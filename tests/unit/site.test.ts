import { describe, expect, it } from 'vitest';
import { LEGACY_PRODUCTION_HOSTS, publicTierShareUrl } from '../../src/lib/config/site';

describe('public site URLs', () => {
	it('recognizes the previous custom domain for data migration', () => {
		expect(LEGACY_PRODUCTION_HOSTS.has('bgm-xswtier.xswt.fyi')).toBe(true);
	});

	it('always builds portable tier links on the official origin', () => {
		expect(publicTierShareUrl('/tier', 'abc-123')).toBe('https://bgm-xtier.xswt.fyi/tier#state=abc-123');
	});
});
