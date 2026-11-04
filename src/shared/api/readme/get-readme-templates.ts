import type { ReadmeTemplateType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getReadmeTemplates = async (
	includeInactive = false,
): Promise<ReadmeTemplateType[]> => {
	const response = await apiClient.get<ReadmeTemplateType[]>(
		`${API_URLS.readme}/templates`,
		{
			params: includeInactive ? { include_inactive: true } : undefined,
		},
	);

	return response.data;
};
