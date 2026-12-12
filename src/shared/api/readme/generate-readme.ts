import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type ReadmeGenerationAcceptedType = {
	generationId: string;
	status: string;
	version: number;
};

export type GenerateReadmeType = {
	templateId?: string | null;
	providerId?: string | null;
	model?: string | null;
	force?: boolean;
};

export const generateReadme = async (
	serviceId: string,
	dto: GenerateReadmeType,
): Promise<ReadmeGenerationAcceptedType> => {
	const response = await apiClient.post<ReadmeGenerationAcceptedType>(
		`${API_URLS.readme}/services/${serviceId}/generate`,
		dto,
	);

	return response.data;
};
