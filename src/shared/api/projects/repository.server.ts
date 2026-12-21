import type { ProjectType } from '@/entities/project';
import { apiClient } from '@/shared/api/client.server';
import type { ProjectsFiltersType } from '@/shared/api/projects/types';
import { API_URLS } from '@/shared/config/api-urls';

export const projectsServerRepository = {
	async list(filters: ProjectsFiltersType = {}): Promise<ProjectType[]> {
		try {
			const response = await apiClient.get<ProjectType[]>(API_URLS.projects, {
				params: filters,
			});

			return response.data;
		} catch (error) {
			console.error(error);
			return [];
		}
	},

	async getById(id: string): Promise<ProjectType | null> {
		try {
			const response = await apiClient.get<ProjectType>(
				`${API_URLS.projects}/${id}`,
			);
			return response.data;
		} catch {
			return null;
		}
	},
};
