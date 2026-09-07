import type { TeamType } from '@/entities/team';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type CreateTeamDtoType = {
	name: string;
	slug: string;
	description?: string;
};

export const createTeam = async (dto: CreateTeamDtoType): Promise<TeamType> => {
	const response = await apiClient.post<TeamType>(API_URLS.teams, dto);
	return response.data;
};
