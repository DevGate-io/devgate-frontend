import type { ServiceType } from '@/entities/service';
import type { TemplateType } from '@/entities/template';
import { apiClient } from '@/shared/api/client';
import type {
	CreateTemplateDtoType,
	RunTemplateDtoType,
	RunTemplateResponseType,
	TemplatesFiltersType,
	UpdateTemplateDtoType,
} from '@/shared/api/templates/types';
import { API_URLS } from '@/shared/config/api-urls';

export const templatesRepository = {
	async list(filters: TemplatesFiltersType = {}): Promise<TemplateType[]> {
		try {
			const response = await apiClient.get<TemplateType[]>(API_URLS.templates, {
				params: filters,
			});

			return response.data;
		} catch (error) {
			console.error(error);
			return [];
		}
	},

	async getById(id: string): Promise<TemplateType | null> {
		try {
			const response = await apiClient.get<TemplateType>(
				`${API_URLS.templates}/${id}`,
			);
			return response.data;
		} catch {
			return null;
		}
	},

	async create(dto: CreateTemplateDtoType): Promise<TemplateType> {
		const response = await apiClient.post<TemplateType>(
			API_URLS.templates,
			dto,
		);
		return response.data;
	},

	async update(id: string, dto: UpdateTemplateDtoType): Promise<TemplateType> {
		const response = await apiClient.patch<TemplateType>(
			`${API_URLS.templates}/${id}`,
			dto,
		);
		return response.data;
	},

	async delete(id: string, repositoryToDelete?: string): Promise<void> {
		const templatePath = `${API_URLS.templates}/${id}`;

		if (repositoryToDelete === undefined) {
			await apiClient.delete(templatePath);
			return;
		}

		await apiClient.delete(`${templatePath}/repository`, {
			params: { project: repositoryToDelete },
		});
	},

	async run(id: string, dto: RunTemplateDtoType): Promise<ServiceType> {
		const response = await apiClient.post<RunTemplateResponseType>(
			`${API_URLS.templates}/${id}/run`,
			dto,
		);
		return response.data.service;
	},
};
