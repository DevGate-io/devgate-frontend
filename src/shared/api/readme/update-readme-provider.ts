import type { ReadmeProviderKind, ReadmeProviderType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type ReadmeProviderUpdateType = {
	name?: string;
	kind?: ReadmeProviderKind;
	baseUrl?: string;
	model?: string;
	models?: string[];
	apiKey?: string;
	apiKeyHeader?: string | null;
	chatPath?: string | null;
	clearApiKey?: boolean;
	isDefault?: boolean;
	isActive?: boolean;
};

export const updateReadmeProvider = async (
	providerId: string,
	dto: ReadmeProviderUpdateType,
): Promise<ReadmeProviderType> => {
	const response = await apiClient.patch<ReadmeProviderType>(
		`${API_URLS.readme}/llm/providers/${providerId}`,
		dto,
	);

	return response.data;
};
