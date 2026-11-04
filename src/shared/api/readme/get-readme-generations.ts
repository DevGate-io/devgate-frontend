import type { ReadmeGenerationSummaryType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getReadmeGenerations = async (
	serviceId: string,
): Promise<ReadmeGenerationSummaryType[]> => {
	const response = await apiClient.get<ReadmeGenerationSummaryType[]>(
		`${API_URLS.readme}/services/${serviceId}/generations`,
		{ params: { limit: 20 } },
	);

	return response.data;
};
