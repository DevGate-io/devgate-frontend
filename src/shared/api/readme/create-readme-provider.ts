import type { ReadmeProviderKind, ReadmeProviderType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type ReadmeProviderCreateType = {
	name: string;
	kind: ReadmeProviderKind;
	baseUrl: string;
	model: string;
	models?: string[];
	apiKey: string | null;
	apiKeyHeader?: string | null;
	chatPath?: string | null;
	isDefault: boolean;
};

export const createReadmeProvider = async (
	dto: ReadmeProviderCreateType,
): Promise<ReadmeProviderType> => {
	const response = await apiClient.post<ReadmeProviderType>(
		`${API_URLS.readme}/llm/providers`,
		dto,
	);

	return response.data;
};
