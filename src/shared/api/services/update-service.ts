'use server';

import { revalidatePath } from 'next/cache';
import type { ServiceType } from '@/entities/service';
import { apiClient } from '@/shared/api/client';
import type { CreateServiceDtoType } from '@/shared/api/services/create-service';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export type UpdateServiceDtoType = CreateServiceDtoType;

export const updateService = async (
	id: string,
	dto: UpdateServiceDtoType,
): Promise<ServiceType> => {
	const response = await apiClient.patch<ServiceType>(
		`${API_URLS.services}/${id}`,
		dto,
	);
	revalidatePath(pageConfig.catalog);
	revalidatePath(pageConfig.service(id));
	return response.data;
};
