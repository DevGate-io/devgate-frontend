import type { ProjectType } from '@/entities/project';
import { apiClient } from '@/shared/api/client';
import type {
	CreateProjectDtoType,
	ProjectsFiltersType,
	UpdateProjectDtoType,
} from '@/shared/api/projects/types';
import { API_URLS } from '@/shared/config/api-urls';

export const projectsRepository = {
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

	async create(dto: CreateProjectDtoType): Promise<ProjectType> {
		const response = await apiClient.post<ProjectType>(API_URLS.projects, dto);
		return response.data;
	},

	async update(id: string, dto: UpdateProjectDtoType): Promise<ProjectType> {
		const response = await apiClient.patch<ProjectType>(
			`${API_URLS.projects}/${id}`,
			dto,
		);
		return response.data;
	},

	async delete(id: string): Promise<void> {
		await apiClient.delete(`${API_URLS.projects}/${id}`);
	},
};
