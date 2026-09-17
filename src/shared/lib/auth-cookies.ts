import type { NextRequest, NextResponse } from 'next/server';
import type { AccessTokenResponse } from '@/shared/api/auth/types';
import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from '@/shared/constants';

export const AUTH_COOKIE_OPTIONS = {
	httpOnly: true,
	sameSite: 'lax',
	secure: process.env.NODE_ENV === 'production' && process.env.COOKIE_SECURE !== 'false',
	path: '/',
} as const;

export const applyAuthCookies = (
	response: NextResponse,
	tokens: AccessTokenResponse,
) => {
	response.cookies.set(
		ACCESS_TOKEN_KEY,
		tokens.accessToken,
		AUTH_COOKIE_OPTIONS,
	);

	response.cookies.set(
		REFRESH_TOKEN_KEY,
		tokens.refreshToken,
		AUTH_COOKIE_OPTIONS,
	);
};

export const clearAuthCookiesOnResponse = (response: NextResponse) => {
	response.cookies.delete(ACCESS_TOKEN_KEY);
	response.cookies.delete(REFRESH_TOKEN_KEY);
};

export const setRequestTokens = (
	request: NextRequest,
	tokens: AccessTokenResponse,
) => {
	request.cookies.set(ACCESS_TOKEN_KEY, tokens.accessToken);
	request.cookies.set(REFRESH_TOKEN_KEY, tokens.refreshToken);
};
