import type { IntegrationType } from '@/entities/integration';
import { apiClient } from '@/shared/api/client.server';
import { API_URLS } from '@/shared/config/api-urls';

export const integrationsServerRepository = {
	async list(): Promise<IntegrationType[]> {
		try {
			const response = await apiClient.get<IntegrationType[]>(
				API_URLS.integrations,
			);

			return response.data;
		} catch (error) {
			console.error(error);

			return [];
		}
	},
};
