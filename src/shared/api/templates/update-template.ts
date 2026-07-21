'use server';

import { revalidatePath } from 'next/cache';
import type { TemplateType } from '@/entities/template';
import { apiClient } from '@/shared/api/client';
import type { CreateTemplateDtoType } from '@/shared/api/templates/create-template';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export type UpdateTemplateDtoType = CreateTemplateDtoType;

export const updateTemplate = async (
	id: string,
	dto: UpdateTemplateDtoType,
): Promise<TemplateType> => {
	const response = await apiClient.patch<TemplateType>(
		`${API_URLS.templates}/${id}`,
		dto,
	);
	revalidatePath(pageConfig.templates);
	revalidatePath(pageConfig.template(id));
	return response.data;
};
