import { describe, expect, it } from 'vitest';
import en from '../../messages/en.json';
import zh from '../../messages/zh.json';

const enMessages: Record<string, string> = en;
const zhMessages: Record<string, string> = zh;

const keys = (messages: Record<string, string>) =>
	Object.keys(messages)
		.filter((key) => key !== '$schema')
		.sort();

const placeholders = (message: string) =>
	[...message.matchAll(/\{([A-Za-z_][A-Za-z0-9_]*)\}/g)].map((match) => match[1]).sort();

describe('i18n messages', () => {
	it('keeps English and Chinese keys in sync', () => {
		expect(keys(zhMessages)).toEqual(keys(enMessages));
	});

	it('keeps interpolation placeholders in sync', () => {
		for (const key of keys(enMessages)) {
			expect(placeholders(zhMessages[key]), key).toEqual(placeholders(enMessages[key]));
		}
	});
});
