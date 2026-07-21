'use server';

import type { TemplateType } from '@/entities/template';
import { apiClient } from '@/shared/api/client';
import type { TemplatesFiltersType } from '@/shared/api/templates/types';
import { API_URLS } from '@/shared/config/api-urls';

export const getTemplates = async (
	filters: TemplatesFiltersType = {},
): Promise<TemplateType[]> => {
	try {
		const response = await apiClient.get<TemplateType[]>(API_URLS.templates, {
			params: filters,
		});

		return response.data;
	} catch (error) {
		console.error(error);
		return [];
	}
};
