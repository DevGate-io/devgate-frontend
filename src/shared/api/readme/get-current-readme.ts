import axios from 'axios';
import type { CurrentReadmeType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getCurrentReadme = async (
	serviceId: string,
): Promise<CurrentReadmeType | null> => {
	try {
		const response = await apiClient.get<CurrentReadmeType>(
			`${API_URLS.readme}/services/${serviceId}/readme`,
		);

		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error) && error.response?.status === 404) {
			return null;
		}

		throw error;
	}
};
