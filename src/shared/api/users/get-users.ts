'use server';

import type { TeamMemberUserType } from '@/entities/user';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type UsersFiltersType = {
	search?: string;
};

export const getUsers = async (
	filters: UsersFiltersType = {},
): Promise<TeamMemberUserType[]> => {
	try {
		const response = await apiClient.get<TeamMemberUserType[]>(API_URLS.users, {
			params: filters,
		});

		return response.data;
	} catch (error) {
		console.error(error);

		return [];
	}
};
