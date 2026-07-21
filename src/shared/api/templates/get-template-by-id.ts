'use server';

import type { TemplateType } from '@/entities/template';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getTemplateById = async (
	id: string,
): Promise<TemplateType | null> => {
	try {
		const response = await apiClient.get<TemplateType>(
			`${API_URLS.templates}/${id}`,
		);
		return response.data;
	} catch {
		return null;
	}
};
