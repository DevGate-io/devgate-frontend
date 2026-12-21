import type { ServiceType } from '@/entities/service';
import { apiClient } from '@/shared/api/client.server';
import type { ServicesFiltersType } from '@/shared/api/services/types';
import { API_URLS } from '@/shared/config/api-urls';

export const servicesServerRepository = {
	async list(filters: ServicesFiltersType = {}): Promise<ServiceType[]> {
		try {
			const response = await apiClient.get<ServiceType[]>(API_URLS.services, {
				params: filters,
			});

			return response.data;
		} catch (error) {
			console.error(error);
			return [];
		}
	},

	async getById(id: string): Promise<ServiceType | null> {
		try {
			const response = await apiClient.get<ServiceType>(
				`${API_URLS.services}/${id}`,
			);
			return response.data;
		} catch {
			return null;
		}
	},

	async getTags(): Promise<string[]> {
		try {
			const response = await apiClient.get<string[]>(
				`${API_URLS.services}/tags`,
			);
			return response.data;
		} catch (error) {
			console.error(error);
			return [];
		}
	},
};
