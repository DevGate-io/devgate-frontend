import type { ReadmeSettingsType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getReadmeSettings = async (
	serviceId: string,
): Promise<ReadmeSettingsType> => {
	const response = await apiClient.get<ReadmeSettingsType>(
		`${API_URLS.readme}/services/${serviceId}/settings`,
	);

	return response.data;
};
