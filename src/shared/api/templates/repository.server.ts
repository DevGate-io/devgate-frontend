import type { TemplateType } from '@/entities/template';
import { apiClient } from '@/shared/api/client.server';
import type { TemplatesFiltersType } from '@/shared/api/templates/types';
import { API_URLS } from '@/shared/config/api-urls';

export const templatesServerRepository = {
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
};
