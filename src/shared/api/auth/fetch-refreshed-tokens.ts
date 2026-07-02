import type { AccessTokenResponse } from '@/shared/api/auth/types';
import { API_URLS } from '@/shared/config/api-urls';
import { BACKEND_REFRESH_COOKIE_NAME } from '@/shared/constants';

/**
 * Low-level refresh request built on `fetch` (no `next/headers`) so it can run
 * both in the Edge middleware and in server actions.
 */
export const fetchRefreshedTokens = async (
	refreshToken: string,
): Promise<AccessTokenResponse> => {
	const response = await fetch(
		`${process.env.NEXT_PUBLIC_API_URL}${API_URLS.refresh}`,
		{
			method: 'POST',
			headers: { Cookie: `${BACKEND_REFRESH_COOKIE_NAME}=${refreshToken}` },
			cache: 'no-store',
		},
	);

	if (!response.ok) {
		throw new Error(`Refresh failed: ${response.status}`);
	}

	return (await response.json()) as Promise<AccessTokenResponse>;
};
