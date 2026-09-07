import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const deleteTemplate = async (id: string): Promise<void> => {
	await apiClient.delete(`${API_URLS.templates}/${id}`);
};
