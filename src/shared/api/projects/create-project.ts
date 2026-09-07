import type { ProjectType } from '@/entities/project';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type CreateProjectDtoType = {
	name: string;
	slug: string;
	description?: string;
	teamId: string;
};

export const createProject = async (
	dto: CreateProjectDtoType,
): Promise<ProjectType> => {
	const response = await apiClient.post<ProjectType>(API_URLS.projects, dto);
	return response.data;
};
