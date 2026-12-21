import type { User } from '@/entities/user';
import { setAuthCookies } from '@/shared/api/auth/actions';
import { logout } from '@/shared/api/auth/logout';
import { refreshSession } from '@/shared/api/auth/refresh-session';
import type {
	AuthDto,
	AuthenticatedResponse,
	RegisterDto,
} from '@/shared/api/auth/types';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const authRepository = {
	setAuthCookies,
	refreshSession,
	logout,

	async getCurrentUser(): Promise<User> {
		const response = await apiClient.get<User>(API_URLS.currentUser);
		return response.data;
	},

	async login(data: AuthDto): Promise<AuthenticatedResponse> {
		const response = await apiClient.post<AuthenticatedResponse>(
			API_URLS.login,
			data,
		);

		return response.data;
	},

	async register(data: RegisterDto): Promise<AuthenticatedResponse> {
		const response = await apiClient.post<AuthenticatedResponse>(
			API_URLS.register,
			data,
		);

		return response.data;
	},

	async isNeedRegister() {
		const response = await apiClient.get<boolean>(API_URLS.needRegister);

		return response.data;
	},
};
