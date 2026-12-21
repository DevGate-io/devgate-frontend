'use server';

import { redirect } from 'next/navigation';
import { clearAuthCookies } from '@/shared/api/auth/actions';
import { apiClient } from '@/shared/api/client.server';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export const logout = async () => {
	try {
		await apiClient.post(API_URLS.logout);
	} catch (error) {
		console.error(error);
	}

	await clearAuthCookies();
	redirect(pageConfig.auth.login);
};
