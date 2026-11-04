import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type ReadmeProviderTestType = {
	ok: boolean;
	detail: string | null;
};

export const testReadmeProvider = async (
	providerId: string,
): Promise<ReadmeProviderTestType> => {
	const response = await apiClient.post<ReadmeProviderTestType>(
		`${API_URLS.readme}/llm/providers/${providerId}/test`,
	);

	return response.data;
};
