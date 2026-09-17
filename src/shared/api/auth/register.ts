import type {
	AuthenticatedResponse,
	RegisterDto,
} from '@/shared/api/auth/types';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const register = async (
	data: RegisterDto,
): Promise<AuthenticatedResponse> => {
	const response = await apiClient.post<AuthenticatedResponse>(
		API_URLS.register,
		data,
	);

	return response.data;
};
