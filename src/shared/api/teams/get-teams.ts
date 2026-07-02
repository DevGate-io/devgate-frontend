'use server';

import type { TeamType } from '@/entities/team';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type TeamsFiltersType = {
	search?: string;
};

export const getTeams = async (
	filters: TeamsFiltersType = {},
): Promise<TeamType[]> => {
	try {
		const response = await apiClient.get<TeamType[]>(API_URLS.teams, {
			params: filters,
		});

		return response.data;
	} catch (error) {
		console.error(error);
		return [];
	}
};
