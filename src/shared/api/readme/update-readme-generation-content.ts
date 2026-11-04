import type { ReadmeGenerationType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type ReadmeGenerationContentUpdateType = {
	content: string;
	comment?: string | null;
};

export const updateReadmeGenerationContent = async (
	generationId: string,
	dto: ReadmeGenerationContentUpdateType,
): Promise<ReadmeGenerationType> => {
	const response = await apiClient.patch<ReadmeGenerationType>(
		`${API_URLS.readme}/generations/${generationId}/content`,
		dto,
	);

	return response.data;
};
