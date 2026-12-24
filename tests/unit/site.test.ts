import { describe, expect, it } from 'vitest';
import { SERVER_USER_AGENT, publicTierShareUrl } from '../../src/lib/config/site';

describe('public site URLs', () => {
	it('uses a production User-Agent for server proxy requests', () => {
		expect(SERVER_USER_AGENT).toContain('BGM-XTier');
		expect(SERVER_USER_AGENT).not.toContain('(dev)');
	});

	it('always builds portable tier links on the official origin', () => {
		expect(publicTierShareUrl('/tier', 'abc-123')).toBe('https://bgm-xtier.xswt.fyi/tier#state=abc-123');
	});
});
