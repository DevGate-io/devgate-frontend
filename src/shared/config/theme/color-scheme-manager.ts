'use client';

import type { MantineColorSchemeManager } from '@mantine/core';
import { COLOR_SCHEME_COOKIE } from '@/shared/constants';

const ONE_YEAR = 60 * 60 * 24 * 365;

const readCookie = (): string | null => {
	if (typeof document === 'undefined') {
		return null;
	}

	return (
		document.cookie
			.split('; ')
			.map((entry) => entry.split('='))
			.find(([name]) => name === COLOR_SCHEME_COOKIE)?.[1] ?? null
	);
};

const writeCookie = (value: string, maxAge: number): void => {
	// biome-ignore lint/suspicious/noDocumentCookie: Mantine v8 не предоставляет cookie-менеджер, нужна клиентская запись не-httpOnly куки схемы
	document.cookie = `${COLOR_SCHEME_COOKIE}=${encodeURIComponent(value)}; path=/; sameSite=lax; max-age=${maxAge}`;
};

export const cookieColorSchemeManager = (): MantineColorSchemeManager => ({
	get: (defaultValue) => {
		const value = readCookie();
		return value === 'light' || value === 'dark' ? value : defaultValue;
	},
	set: (value) => {
		writeCookie(value, ONE_YEAR);
	},
	subscribe: () => undefined,
	unsubscribe: () => undefined,
	clear: () => {
		writeCookie('', 0);
	},
});
