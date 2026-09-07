import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const isNeedRegister = async () => {
	const response = await apiClient.get<boolean>(API_URLS.needRegister);

	return response.data;
};
