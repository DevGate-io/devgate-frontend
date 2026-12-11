import type { ReadmeGenerationEventType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getReadmeGenerationEvents = async (
	generationId: string,
): Promise<ReadmeGenerationEventType[]> => {
	const response = await apiClient.get<ReadmeGenerationEventType[]>(
		`${API_URLS.readme}/generations/${generationId}/events`,
		{ params: { limit: 200 } },
	);

	return response.data;
};
