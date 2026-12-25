import { expect, test } from '@playwright/test';
import lzString from 'lz-string';
import { makeItem, makeStore, mockSubject, seedTierPage } from './fixtures';
import type { TierDef } from '../../src/lib/schemas/item';

const { compressToEncodedURIComponent } = lzString;

function shareHash(tiers: TierDef[]): string {
	// 与 tierSerialize 的 SharePayload 同构（渲染字段即可，条目留空）
	const payload = {
		v: 1,
		t: tiers.map((tier) => ({ id: tier.id, l: tier.label, c: tier.color, i: [] })),
		u: [],
	};
	return `#state=${compressToEncodedURIComponent(JSON.stringify(payload))}`;
}

async function openShareLink(page: import('@playwright/test').Page, hash: string) {
	await page.goto('/');
	await page.goto(`/tier${hash}`);
}

test('opening a shared link asks before replacing an existing session', async ({ page }) => {
	await seedTierPage(page);
	await expect(page.getByTestId('tier-bar')).toHaveCount(2);

	const shared = makeStore(1);
	shared.tiers[0].label = 'SHARED';
	const hash = shareHash(shared.tiers);

	// 全新导航打开分享链接：本地已有会话 → 必须先确认
	await openShareLink(page, hash);
	const dialog = page.getByRole('dialog');
	await expect(dialog).toBeVisible();

	// 取消：当前会话原样保留，hash 被清掉（刷新不再触发覆盖流程）
	await page.getByRole('button', { name: /cancel/i }).click();
	await expect(dialog).toBeHidden();
	await expect(page.getByTestId('tier-bar')).toHaveCount(2);
	await expect(page).not.toHaveURL(/#state=/);

	// 再次打开并确认：会话被分享 payload 整体替换（首档标签 A → SHARED）
	await openShareLink(page, hash);
	await expect(page.getByRole('dialog')).toBeVisible();
	await page.getByRole('button', { name: /load & replace/i }).click();
	await expect(page.getByTestId('tier-bar')).toHaveCount(2);
	await expect(page.getByTestId('tier-label-input').first()).toHaveValue('SHARED');
	await expect(page.getByTestId('undo-button')).toBeDisabled();
});

test('refreshing a shared session restores silently without a dialog', async ({ page }) => {
	await seedTierPage(page);
	const shared = makeStore(1);
	shared.tiers[0].label = 'SHARED';
	const hash = shareHash(shared.tiers);

	// 首次打开需要确认（本地已有会话），确认后进入分享会话
	await openShareLink(page, hash);
	await page.getByRole('button', { name: /load & replace/i }).click();
	await expect(page.getByTestId('tier-label-input').first()).toHaveValue('SHARED');

	// 刷新本页：已转为本地会话，地址栏不再保留 #state=，后续编辑不会被旧快照覆盖
	await expect(page).not.toHaveURL(/#state=/);
	const firstLabel = page.getByTestId('tier-label-input').first();
	await firstLabel.fill('EDITED');
	await firstLabel.blur();
	await expect(firstLabel).toHaveValue('EDITED');
	await page.waitForTimeout(450);
	await page.reload();
	await expect(page.getByTestId('tier-label-input').first()).toHaveValue('EDITED');
	await expect(page.getByRole('dialog')).toBeHidden();
});

test('reloading while share confirmation dialog is open keeps requiring confirmation', async ({ page }) => {
	await seedTierPage(page);
	const shared = makeStore(1);
	shared.tiers[0].label = 'SHARED';
	const hash = shareHash(shared.tiers);

	await openShareLink(page, hash);
	await expect(page.getByRole('dialog')).toBeVisible();

	await page.reload();
	await expect(page.getByRole('dialog')).toBeVisible();
	await page.getByRole('button', { name: /cancel/i }).click();
	await expect(page.getByRole('dialog')).toBeHidden();
	await expect(page.getByTestId('tier-label-input').first()).toHaveValue('A');
	await expect(page).not.toHaveURL(/#state=/);
});

test('draft restore and silent share entry emit no page errors on mount', async ({ page }) => {
	const pageErrors: string[] = [];
	page.on('pageerror', (err) => pageErrors.push(err.message));

	const draft = { ...makeStore(2), savedAt: new Date().toISOString() };
	await page.goto('/');
	await page.evaluate((data) => localStorage.setItem('bgmtier-draft-v1', JSON.stringify(data)), draft);
	await page.goto('/tier?draft=1');
	await expect(page.getByTestId('tier-bar')).toHaveCount(2);
	await expect(page).toHaveURL(/\/tier$/);

	await page.evaluate(() => localStorage.clear());
	const shared = makeStore(1);
	shared.tiers[0].label = 'SILENT';
	await openShareLink(page, shareHash(shared.tiers));
	await expect(page.getByTestId('tier-label-input').first()).toHaveValue('SILENT');
	await expect(page).toHaveURL(/\/tier$/);

	expect(pageErrors).toEqual([]);
});

for (const source of ['index=123', 'user=demo']) {
	test(`imported backup survives reload from ${source}`, async ({ page }) => {
		await page.route('https://api.bgm.tv/v0/**', (route) => {
			if (route.request().url().endsWith('/subjects/99')) return route.fulfill({ json: mockSubject(99) });
			const item = source.startsWith('index=') ? { id: 99 } : { subject_id: 99 };
			return route.fulfill({ json: { data: [item], total: 1 } });
		});
		await page.goto(`/tier?${source}`);
		const pool = page.getByTestId('unranked-zone');
		await expect(pool.locator('[data-item-id="subject:99"]')).toBeVisible();

		const backup = makeStore(1);
		backup.tiers[0].items.push(makeItem(2));
		await page.locator('input[type="file"]').setInputFiles({
			name: 'backup.json',
			mimeType: 'application/json',
			buffer: Buffer.from(JSON.stringify(backup)),
		});
		await expect(page).toHaveURL(/\/tier$/);
		await page.reload();
		await expect(page.getByTestId('tier-label-input').first()).toHaveValue('A');
		await expect(page.getByTestId('tier-zone').first().locator('[data-item-id]')).toHaveAttribute(
			'data-item-id',
			'subject:2',
		);
		await expect(pool.locator('[data-item-id]')).toHaveAttribute('data-item-id', 'subject:1');
	});
}

test('re-importing the same backup after freeing storage quota persists across reload', async ({ page }) => {
	await seedTierPage(page);
	await expect(page.getByTestId('tier-label-input').first()).toHaveValue('A');

	const longLabel = 'QUOTA_RECOVERY_BACKUP_LONG_LABEL_1234567890';
	const backup = makeStore(3);
	backup.tiers[0].label = longLabel;
	const backupJson = JSON.stringify(backup);

	// Fill localStorage until the browser hits its real QuotaExceededError boundary.
	await page.evaluate(() => {
		const chunk = 'x'.repeat(1024 * 256);
		let buf = '';
		try {
			while (true) {
				buf += chunk;
				localStorage.setItem('__quota_filler__', buf);
			}
		} catch {
			// Pad down to single characters so a slightly longer label truly hits QuotaExceededError.
			let padIdx = 0;
			for (const size of [1024 * 16, 1024, 64, 16, 1]) {
				const small = 'y'.repeat(size);
				for (let i = 0; i < 1024; i++) {
					try {
						localStorage.setItem(`__quota_pad_${padIdx++}`, small);
					} catch {
						break;
					}
				}
			}
		}
	});

	// Edit while full: UI updates, persisted store stays at 'A'.
	const firstLabel = page.getByTestId('tier-label-input').first();
	await firstLabel.fill(longLabel);
	await firstLabel.blur();
	await page.waitForTimeout(450);
	const storedAfterEdit = await page.evaluate(() => JSON.parse(localStorage.getItem('tierData-v2') ?? '{}'));
	expect(storedAfterEdit.tiers?.[0]?.label).toBe('A');

	// Import same backup while still full: must warn/keep 'A' in storage.
	const fileInput = page.locator('input[type="file"]');
	await fileInput.setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(backupJson) });
	await expect(page.getByText(/storage is full|存储空间已满/).first()).toBeVisible();
	const storedWhileFull = await page.evaluate(() => JSON.parse(localStorage.getItem('tierData-v2') ?? '{}'));
	expect(storedWhileFull.tiers?.[0]?.label).toBe('A');

	// Free filler space and re-import the exact same backup in the same tab.
	await page.evaluate(() => {
		for (const key of Object.keys(localStorage)) {
			if (key.startsWith('__quota_')) localStorage.removeItem(key);
		}
	});
	await fileInput.setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(backupJson) });
	await expect(page.getByText(/imported|导入成功/).first()).toBeVisible();

	const storedAfterFree = await page.evaluate(() => JSON.parse(localStorage.getItem('tierData-v2') ?? '{}'));
	expect(storedAfterFree.tiers?.[0]?.label).toBe(longLabel);

	await page.reload();
	await expect(page.getByTestId('tier-label-input').first()).toHaveValue(longLabel);
});
