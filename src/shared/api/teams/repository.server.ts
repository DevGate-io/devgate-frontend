import type { TeamType } from '@/entities/team';
import { apiClient } from '@/shared/api/client.server';
import type { TeamsFiltersType } from '@/shared/api/teams/types';
import { API_URLS } from '@/shared/config/api-urls';

export const teamsServerRepository = {
	async list(filters: TeamsFiltersType = {}): Promise<TeamType[]> {
		try {
			const response = await apiClient.get<TeamType[]>(API_URLS.teams, {
				params: filters,
			});

			return response.data;
		} catch (error) {
			console.error(error);
			return [];
		}
	},

	async getById(id: string): Promise<TeamType | null> {
		try {
			const response = await apiClient.get<TeamType>(`${API_URLS.teams}/${id}`);
			return response.data;
		} catch {
			return null;
		}
	},
};
