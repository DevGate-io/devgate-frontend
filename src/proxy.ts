import { type NextRequest, NextResponse } from 'next/server';
import { fetchRefreshedTokens } from '@/shared/api/auth/fetch-refreshed-tokens';
import { isNeedRegister } from '@/shared/api/auth/is-need-register';
import type { AccessTokenResponse } from '@/shared/api/auth/types';
import { pageConfig } from '@/shared/config/page.config';
import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from '@/shared/constants';
import {
	applyAuthCookies,
	clearAuthCookiesOnResponse,
	setRequestTokens,
} from '@/shared/lib/auth-cookies';
import { isTokenExpired } from '@/shared/lib/is-token-expired';

const protectedPrefixes = [
	pageConfig.base,
	pageConfig.catalog,
	pageConfig.templates,
	pageConfig.teams,
	pageConfig.projects,
	pageConfig.admin,
	pageConfig.users,
	pageConfig.profile,
];

// `refreshedTokens` on the response → browser persists them for next requests;
// `request.cookies` (above) → this render already sees them.
const withAuthCookies = (
	response: NextResponse,
	refreshedTokens: AccessTokenResponse | null,
	isAuthorized: boolean,
) => {
	if (refreshedTokens) {
		applyAuthCookies(response, refreshedTokens);
	} else if (!isAuthorized) {
		clearAuthCookiesOnResponse(response);
	}

	return response;
};

const isProtected = (path: string) =>
	protectedPrefixes.some((prefix) =>
		prefix === pageConfig.base
			? path === pageConfig.base
			: path === prefix || path.startsWith(`${prefix}/`),
	);

export const proxy = async (request: NextRequest) => {
	const path = request.nextUrl.pathname;
	const isAuthPath = path === pageConfig.auth;

	let accessToken = request.cookies.get(ACCESS_TOKEN_KEY)?.value;
	const refreshToken = request.cookies.get(REFRESH_TOKEN_KEY)?.value;

	// Cookies can only be written before render, so refresh here (not in the
	// SSR data-fetch interceptor, where cookie writes throw).
	let refreshedTokens: AccessTokenResponse | null = null;

	if ((!accessToken || isTokenExpired(accessToken)) && refreshToken) {
		try {
			refreshedTokens = await fetchRefreshedTokens(refreshToken);
			accessToken = refreshedTokens.accessToken;

			// Forward fresh tokens to the current render, so `cookies()` in the SSR
			// data fetch reads them instead of the stale (expired) request cookie.
			setRequestTokens(request, refreshedTokens);
		} catch {
			accessToken = undefined;
		}
	}

	const isAuthorized = !!accessToken && !isTokenExpired(accessToken);

	if (isAuthorized && isAuthPath) {
		return withAuthCookies(
			NextResponse.redirect(new URL(pageConfig.base, request.nextUrl)),
			refreshedTokens,
			isAuthorized,
		);
	}

	if (isProtected(path) && !isAuthorized) {
		const needRegister = await isNeedRegister();

		// const url = needRegister ? pageConfig.register : pageConfig.admin

		return withAuthCookies(
			NextResponse.redirect(new URL(pageConfig.auth, request.nextUrl)),
			refreshedTokens,
			isAuthorized,
		);
	}

	return withAuthCookies(
		NextResponse.next({ request: { headers: request.headers } }),
		refreshedTokens,
		isAuthorized,
	);
};

export const config = {
	matcher: [
		'/',
		'/auth',
		'/catalog/:path*',
		'/templates/:path*',
		'/teams/:path*',
		'/projects/:path*',
		'/admin/:path*',
		'/users/:path*',
		'/profile/:path*',
	],
};
