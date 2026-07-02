'use server';

import type { TeamType } from '@/entities/team';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getTeamById = async (id: string): Promise<TeamType | null> => {
	try {
		const response = await apiClient.get<TeamType>(`${API_URLS.teams}/${id}`);
		return response.data;
	} catch {
		return null;
	}
};
