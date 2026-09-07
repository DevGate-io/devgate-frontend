import type { ServiceType } from '@/entities/service';
import { apiClient } from '@/shared/api/client';
import type { CreateServiceDtoType } from '@/shared/api/services/create-service';
import { API_URLS } from '@/shared/config/api-urls';

export type UpdateServiceDtoType = CreateServiceDtoType;

export const updateService = async (
	id: string,
	dto: UpdateServiceDtoType,
): Promise<ServiceType> => {
	const response = await apiClient.patch<ServiceType>(
		`${API_URLS.services}/${id}`,
		dto,
	);
	return response.data;
};
