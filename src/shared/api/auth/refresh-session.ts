'use server';

import { cookies } from 'next/headers';
import { clearAuthCookies, setAuthCookies } from '@/shared/api/auth/actions';
import { fetchRefreshedTokens } from '@/shared/api/auth/fetch-refreshed-tokens';
import { REFRESH_TOKEN_KEY } from '@/shared/constants';

export const refreshSession = async (): Promise<string> => {
	const store = await cookies();
	const refreshToken = store.get(REFRESH_TOKEN_KEY)?.value;

	if (!refreshToken) {
		throw new Error('Refresh token is missing');
	}

	try {
		const tokens = await fetchRefreshedTokens(refreshToken);
		await setAuthCookies(tokens.accessToken, tokens.refreshToken);

		return tokens.accessToken;
	} catch (error) {
		await clearAuthCookies();
		throw error;
	}
};
