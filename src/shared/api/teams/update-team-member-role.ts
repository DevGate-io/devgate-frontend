'use server';

import { revalidatePath } from 'next/cache';
import type { TeamMemberType, TeamRole } from '@/entities/team';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export type UpdateTeamMemberRoleDtoType = {
	role: TeamRole;
};

export const updateTeamMemberRole = async (
	teamId: string,
	memberId: string,
	dto: UpdateTeamMemberRoleDtoType,
): Promise<TeamMemberType> => {
	const response = await apiClient.patch<TeamMemberType>(
		`${API_URLS.teams}/${teamId}/members/${memberId}/role`,
		dto,
	);
	revalidatePath(`${pageConfig.teams}/${teamId}`);
	return response.data;
};
