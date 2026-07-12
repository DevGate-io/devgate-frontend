'use server';

import { isAxiosError } from 'axios';
import type { TeamMemberUserType } from '@/entities/user';
import { apiClient } from '@/shared/api/client';
import { getUsers } from '@/shared/api/users/get-users';
import { API_URLS } from '@/shared/config/api-urls';

export const getUserById = async (
	id: string,
): Promise<TeamMemberUserType | null> => {
	try {
		const response = await apiClient.get<TeamMemberUserType>(
			`${API_URLS.users}/${id}`,
		);

		return response.data;
	} catch (error) {
		if (isAxiosError(error) && error.response?.status === 404) {
			return null;
		}

		// TODO: backend may not expose GET /users/:id yet — fall back to the list.
		console.error(error);
		const users = await getUsers();

		return users.find((user) => user.id === id) ?? null;
	}
};
