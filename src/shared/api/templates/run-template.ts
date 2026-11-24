import type { ServiceType } from '@/entities/service';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type RunTemplateDtoType = {
	newRepoName: string;
	private: boolean;
	description?: string;
	ownerTeamId: string;
	projectId: string;
};

// devgate-core-service returns `{ service: <ServiceResponse> }` — the Service created in the
// catalog during the run, in the same shape as `GET /services/{id}`.
type RunTemplateResponseType = {
	service: ServiceType;
};

export const runTemplate = async (
	id: string,
	dto: RunTemplateDtoType,
): Promise<ServiceType> => {
	const response = await apiClient.post<RunTemplateResponseType>(
		`${API_URLS.templates}/${id}/run`,
		dto,
	);
	return response.data.service;
};
