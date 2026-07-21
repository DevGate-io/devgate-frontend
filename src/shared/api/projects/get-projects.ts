'use server';

import type { ProjectType } from '@/entities/project';
import { apiClient } from '@/shared/api/client';
import type { ProjectsFiltersType } from '@/shared/api/projects/types';
import { API_URLS } from '@/shared/config/api-urls';

export const getProjects = async (
	filters: ProjectsFiltersType = {},
): Promise<ProjectType[]> => {
	try {
		const response = await apiClient.get<ProjectType[]>(API_URLS.projects, {
			params: filters,
		});

		return response.data;
	} catch (error) {
		console.error(error);
		return [];
	}
};
