import type { ReadmeGenerationType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getReadmeGeneration = async (
	generationId: string,
): Promise<ReadmeGenerationType> => {
	const response = await apiClient.get<ReadmeGenerationType>(
		`${API_URLS.readme}/generations/${generationId}`,
	);

	return response.data;
};
