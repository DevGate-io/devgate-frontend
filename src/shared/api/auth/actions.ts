'use server';

import { cookies } from 'next/headers';
import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from '@/shared/constants';
import { AUTH_COOKIE_OPTIONS } from '@/shared/lib/auth-cookies';

export const setAuthCookies = async (
	accessToken: string,
	refreshToken: string,
) => {
	const store = await cookies();

	store.set(ACCESS_TOKEN_KEY, accessToken, AUTH_COOKIE_OPTIONS);
	store.set(REFRESH_TOKEN_KEY, refreshToken, AUTH_COOKIE_OPTIONS);
};

export const clearAuthCookies = async () => {
	try {
		const store = await cookies();
		store.delete(ACCESS_TOKEN_KEY);
		store.delete(REFRESH_TOKEN_KEY);
	} catch (error) {
		console.error(error);
	}
};
