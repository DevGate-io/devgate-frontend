import type { ReadmeTemplateType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type ReadmeTemplateCreateType = {
	name: string;
	description: string | null;
	content: string;
	requiredSections: string[];
	language: string;
	isDefault: boolean;
};

export const createReadmeTemplate = async (
	dto: ReadmeTemplateCreateType,
): Promise<ReadmeTemplateType> => {
	const response = await apiClient.post<ReadmeTemplateType>(
		`${API_URLS.readme}/templates`,
		dto,
	);

	return response.data;
};
