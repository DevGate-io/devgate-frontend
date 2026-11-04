import type { ReadmeTemplateType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type ReadmeTemplateUpdateType = {
	name?: string;
	description?: string | null;
	content?: string;
	requiredSections?: string[];
	language?: string;
	isDefault?: boolean;
	isActive?: boolean;
};

export const updateReadmeTemplate = async (
	templateId: string,
	dto: ReadmeTemplateUpdateType,
): Promise<ReadmeTemplateType> => {
	const response = await apiClient.patch<ReadmeTemplateType>(
		`${API_URLS.readme}/templates/${templateId}`,
		dto,
	);

	return response.data;
};
