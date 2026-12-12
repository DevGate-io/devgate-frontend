import type { ReadmeProviderKind } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type DiscoverReadmeModelsType = {
	providerId?: string;
	kind: ReadmeProviderKind;
	baseUrl: string;
	apiKey?: string;
	apiKeyHeader?: string | null;
	clearApiKey: boolean;
};

export const discoverReadmeModels = async (
	dto: DiscoverReadmeModelsType,
): Promise<string[]> => {
	const response = await apiClient.post<string[]>(
		`${API_URLS.readme}/llm/providers/discover-models`,
		dto,
	);
	return response.data;
};
