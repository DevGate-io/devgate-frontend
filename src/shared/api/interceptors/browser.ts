import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { clearAuthCookies } from '@/shared/api/auth/actions';
import { refreshSession } from '@/shared/api/auth/refresh-session';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

const SKIP_REFRESH_PATHS = [
	API_URLS.login,
	API_URLS.refresh,
	API_URLS.logout,
	API_URLS.currentUser,
];

export const onResponseError = async (error: AxiosError) => {
	const originalRequest = error.config as
		| (InternalAxiosRequestConfig & { _retry?: boolean })
		| undefined;

	const status = error.response?.status;
	const url = originalRequest?.url ?? '';
	const isAuthEndpoint = SKIP_REFRESH_PATHS.some((path) => url.includes(path));

	if (
		status === 401 &&
		originalRequest &&
		!originalRequest._retry &&
		!isAuthEndpoint
	) {
		originalRequest._retry = true;

		try {
			await refreshSession();

			return axios.request(originalRequest);
		} catch {
			await clearAuthCookies();
			window.location.href = pageConfig.auth.login;
		}
	}

	return Promise.reject(error);
};
