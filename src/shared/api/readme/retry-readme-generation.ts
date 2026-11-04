import { apiClient } from '@/shared/api/client';
import type { ReadmeGenerationAcceptedType } from '@/shared/api/readme/generate-readme';
import { API_URLS } from '@/shared/config/api-urls';

export const retryReadmeGeneration = async (
	generationId: string,
): Promise<ReadmeGenerationAcceptedType> => {
	const response = await apiClient.post<ReadmeGenerationAcceptedType>(
		`${API_URLS.readme}/generations/${generationId}/retry`,
	);

	return response.data;
};
