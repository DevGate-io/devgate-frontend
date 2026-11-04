import type { ReadmeProviderType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getReadmeProviders = async (
	includeInactive = false,
): Promise<ReadmeProviderType[]> => {
	const response = await apiClient.get<ReadmeProviderType[]>(
		`${API_URLS.readme}/llm/providers`,
		{
			params: includeInactive ? { include_inactive: true } : undefined,
		},
	);

	return response.data;
};
