'use server';

import type { IntegrationType } from '@/entities/integration';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getIntegrations = async (): Promise<IntegrationType[]> => {
	try {
		const response = await apiClient.get<IntegrationType[]>(
			API_URLS.integrations,
		);

		return response.data;
	} catch (error) {
		console.error(error);

		return [];
	}
};
