import type { User } from '@/entities/user';
import { apiClient } from '@/shared/api/client.server';
import { API_URLS } from '@/shared/config/api-urls';

export const authServerRepository = {
	async getCurrentUser(): Promise<User> {
		const response = await apiClient.get<User>(API_URLS.currentUser);
		return response.data;
	},
};
