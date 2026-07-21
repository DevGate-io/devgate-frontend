'use server';

import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getServiceTags = async (): Promise<string[]> => {
	try {
		const response = await apiClient.get<string[]>(`${API_URLS.services}/tags`);
		return response.data;
	} catch (error) {
		console.error(error);
		return [];
	}
};
