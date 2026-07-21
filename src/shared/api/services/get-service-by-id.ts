'use server';

import type { ServiceType } from '@/entities/service';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getServiceById = async (
	id: string,
): Promise<ServiceType | null> => {
	try {
		const response = await apiClient.get<ServiceType>(
			`${API_URLS.services}/${id}`,
		);
		return response.data;
	} catch {
		return null;
	}
};
