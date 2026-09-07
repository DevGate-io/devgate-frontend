import type { TemplateType } from '@/entities/template';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type CreateTemplateDtoType = {
	name: string;
	slug: string;
	description?: string;
	tags: string[];
	integrationId: string;
	templateOwner: string;
	templateRepo: string;
};

export const createTemplate = async (
	dto: CreateTemplateDtoType,
): Promise<TemplateType> => {
	const response = await apiClient.post<TemplateType>(API_URLS.templates, dto);
	return response.data;
};
