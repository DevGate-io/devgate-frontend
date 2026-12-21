import type { ServiceType } from '@/entities/service';
import { apiClient } from '@/shared/api/client';
import type {
	CreateServiceDtoType,
	ServicesFiltersType,
	UpdateServiceDtoType,
} from '@/shared/api/services/types';
import { API_URLS } from '@/shared/config/api-urls';

export const servicesRepository = {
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

	async create(dto: CreateServiceDtoType): Promise<ServiceType> {
		const response = await apiClient.post<ServiceType>(API_URLS.services, dto);
		return response.data;
	},

	async update(id: string, dto: UpdateServiceDtoType): Promise<ServiceType> {
		const response = await apiClient.patch<ServiceType>(
			`${API_URLS.services}/${id}`,
			dto,
		);
		return response.data;
	},

	async delete(id: string): Promise<void> {
		await apiClient.delete(`${API_URLS.services}/${id}`);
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
