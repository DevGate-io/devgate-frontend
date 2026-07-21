'use server';

import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type IntegrationRepositoryType = {
	name: string;
	fullName: string;
	private: boolean;
	htmlUrl: string;
	description?: string;
	defaultBranch: string;
	updatedAt?: string;
	isTemplate: boolean;
};

export const getIntegrationRepos = async (
	id: string,
): Promise<IntegrationRepositoryType[]> => {
	const response = await apiClient.get<IntegrationRepositoryType[]>(
		`${API_URLS.integrations}/${id}/repos`,
	);

	return response.data;
};
