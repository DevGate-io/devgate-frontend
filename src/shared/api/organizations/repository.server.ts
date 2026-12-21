import type { OrganizationType } from '@/entities/organization';
import { apiClient } from '@/shared/api/client.server';
import { API_URLS } from '@/shared/config/api-urls';

export const organizationsServerRepository = {
	async list(): Promise<OrganizationType[]> {
		try {
			const response = await apiClient.get<OrganizationType[]>(
				API_URLS.organizations,
			);

			return response.data;
		} catch (error) {
			console.error(error);
			return [];
		}
	},
};
