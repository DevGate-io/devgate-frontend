import type { ReadmeGenerationType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const approveReadmeGeneration = async (
	generationId: string,
	comment?: string | null,
): Promise<ReadmeGenerationType> => {
	const response = await apiClient.post<ReadmeGenerationType>(
		`${API_URLS.readme}/generations/${generationId}/approve`,
		{ comment: comment ?? null },
	);

	return response.data;
};
