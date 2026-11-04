import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const deleteReadmeProvider = async (
	providerId: string,
): Promise<void> => {
	await apiClient.delete(`${API_URLS.readme}/llm/providers/${providerId}`);
};
