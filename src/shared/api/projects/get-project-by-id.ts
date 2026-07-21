'use server';

import type { ProjectType } from '@/entities/project';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const getProjectById = async (
	id: string,
): Promise<ProjectType | null> => {
	try {
		const response = await apiClient.get<ProjectType>(
			`${API_URLS.projects}/${id}`,
		);
		return response.data;
	} catch {
		return null;
	}
};
