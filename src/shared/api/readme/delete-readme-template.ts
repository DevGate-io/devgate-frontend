import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const deleteReadmeTemplate = async (
	templateId: string,
): Promise<void> => {
	await apiClient.delete(`${API_URLS.readme}/templates/${templateId}`);
};
