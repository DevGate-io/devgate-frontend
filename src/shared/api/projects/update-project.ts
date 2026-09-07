import type { ProjectType } from '@/entities/project';
import { apiClient } from '@/shared/api/client';
import type { CreateProjectDtoType } from '@/shared/api/projects/create-project';
import { API_URLS } from '@/shared/config/api-urls';

export type UpdateProjectDtoType = CreateProjectDtoType;

export const updateProject = async (
	id: string,
	dto: UpdateProjectDtoType,
): Promise<ProjectType> => {
	const response = await apiClient.patch<ProjectType>(
		`${API_URLS.projects}/${id}`,
		dto,
	);
	return response.data;
};
