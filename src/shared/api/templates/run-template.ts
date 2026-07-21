'use server';

import { revalidatePath } from 'next/cache';
import type { ServiceType } from '@/entities/service';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export type RunTemplateDtoType = {
	newRepoName: string;
	private: boolean;
	description?: string;
	ownerTeamId: string;
	projectId: string;
};

// Backend returns `{ service: <raw Service JSON> }` — the created Service passed
// through as-is from catalog-service, not a dedicated scaffolder-service DTO.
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
	revalidatePath(pageConfig.catalog);
	return response.data.service;
};
