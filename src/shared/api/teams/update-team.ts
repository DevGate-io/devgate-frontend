'use server';

import { revalidatePath } from 'next/cache';
import type { TeamType } from '@/entities/team';
import { apiClient } from '@/shared/api/client';
import type { CreateTeamDtoType } from '@/shared/api/teams/create-team';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export type UpdateTeamDtoType = CreateTeamDtoType;

export const updateTeam = async (
	id: string,
	dto: UpdateTeamDtoType,
): Promise<TeamType> => {
	const response = await apiClient.patch<TeamType>(
		`${API_URLS.teams}/${id}`,
		dto,
	);
	revalidatePath(pageConfig.teams);
	revalidatePath(`${pageConfig.teams}/${id}`);
	return response.data;
};
