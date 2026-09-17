import { cookies } from 'next/headers';
import { type NextRequest, NextResponse } from 'next/server';
import {
	ACCESS_TOKEN_KEY,
	BACKEND_REFRESH_COOKIE_NAME,
	REFRESH_TOKEN_KEY,
} from '@/shared/constants';
import { generateAuthorizationHeader } from '@/shared/lib/generateAuthorizationHeader';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const FORBIDDEN_REQUEST_HEADERS = ['host', 'content-length', 'connection', 'origin', 'upgrade'];

const proxyToBackend = async (request: NextRequest) => {
	const store = await cookies();
	const token = store.get(ACCESS_TOKEN_KEY)?.value?.replaceAll('"', '');
	const refreshToken = store.get(REFRESH_TOKEN_KEY)?.value;

	const path = request.nextUrl.pathname.replace(/^\/api/, '');
	const url = `${process.env.NEXT_PUBLIC_API_URL}${path}${request.nextUrl.search}`;

	const headers = new Headers(request.headers);

	for (const header of FORBIDDEN_REQUEST_HEADERS) {
		headers.delete(header);
	}

	if (token) {
		headers.set('Authorization', generateAuthorizationHeader(token));
	}

	if (refreshToken) {
		headers.set('Cookie', `${BACKEND_REFRESH_COOKIE_NAME}=${refreshToken}`);
	}

	const hasBody = request.method !== 'GET' && request.method !== 'HEAD';

	const init: RequestInit & { duplex?: 'half' } = {
		method: request.method,
		headers,
		body: hasBody ? request.body : undefined,
		cache: 'no-store',
	};

	if (hasBody) {
		init.duplex = 'half';
	}

	try {
		const response = await fetch(url, init);

		return new NextResponse(response.body, {
			status: response.status,
			statusText: response.statusText,
			headers: response.headers,
		});
	} catch (error) {
		console.error(error);

		return NextResponse.json({ error: 'Bad gateway' }, { status: 502 });
	}
};

export const GET = proxyToBackend;
export const POST = proxyToBackend;
export const PUT = proxyToBackend;
export const PATCH = proxyToBackend;
export const DELETE = proxyToBackend;
export const HEAD = proxyToBackend;
