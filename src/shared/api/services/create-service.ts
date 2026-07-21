'use server';

import { revalidatePath } from 'next/cache';
import type { ServiceEnvironmentType, ServiceType } from '@/entities/service';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export type CreateServiceDtoType = {
	name: string;
	slug: string;
	description?: string;
	language?: string;
	ownerTeamId: string;
	projectId: string;
	repoUrl?: string;
	pipelineUrl?: string;
	docsUrl?: string;
	tags: string[];
	environments: ServiceEnvironmentType[];
};

export const createService = async (
	dto: CreateServiceDtoType,
): Promise<ServiceType> => {
	const response = await apiClient.post<ServiceType>(API_URLS.services, dto);
	revalidatePath(pageConfig.catalog);
	return response.data;
};
