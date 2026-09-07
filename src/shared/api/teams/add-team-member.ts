import type { TeamMemberType, TeamRole } from '@/entities/team';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type AddTeamMemberDtoType = {
	userId: string;
	role: TeamRole;
};

export const addTeamMember = async (
	teamId: string,
	dto: AddTeamMemberDtoType,
): Promise<TeamMemberType> => {
	const response = await apiClient.post<TeamMemberType>(
		`${API_URLS.teams}/${teamId}/members`,
		dto,
	);
	return response.data;
};
