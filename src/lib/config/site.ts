export const PUBLIC_SITE_ORIGIN = 'https://bgm-xtier.xswt.fyi';

export const SERVER_USER_AGENT = 'xswt442-cmd/BGM-XTier/1.0 (https://bgm-xtier.xswt.fyi)';

export function publicTierShareUrl(pathname: string, encodedState: string): string {
	return new URL(`${pathname}#state=${encodedState}`, PUBLIC_SITE_ORIGIN).toString();
}
