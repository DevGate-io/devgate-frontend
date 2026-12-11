import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const cancelReadmeGeneration = async (
	generationId: string,
): Promise<void> => {
	await apiClient.post(`${API_URLS.readme}/generations/${generationId}/cancel`);
};
