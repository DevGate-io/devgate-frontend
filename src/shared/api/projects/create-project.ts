'use server';

import { revalidatePath } from 'next/cache';
import type { ProjectType } from '@/entities/project';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export type CreateProjectDtoType = {
	name: string;
	slug: string;
	description?: string;
	teamId: string;
};

export const createProject = async (
	dto: CreateProjectDtoType,
): Promise<ProjectType> => {
	const response = await apiClient.post<ProjectType>(API_URLS.projects, dto);
	revalidatePath(pageConfig.projects);
	return response.data;
};
