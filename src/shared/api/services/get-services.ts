'use server';

import type { ServiceType } from '@/entities/service';
import { apiClient } from '@/shared/api/client';
import type { ServicesFiltersType } from '@/shared/api/services/types';
import { API_URLS } from '@/shared/config/api-urls';

export const getServices = async (
	filters: ServicesFiltersType = {},
): Promise<ServiceType[]> => {
	try {
		const response = await apiClient.get<ServiceType[]>(API_URLS.services, {
			params: filters,
		});

		return response.data;
	} catch (error) {
		console.error(error);
		return [];
	}
};
