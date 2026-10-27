import type { OrganizationType } from '@/entities/organization';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

// Errors are propagated on purpose: the setup gate must not redirect when the
// backend is unavailable — only on a successful empty list.
export const getOrganizations = async (): Promise<OrganizationType[]> => {
	const response = await apiClient.get<OrganizationType[]>(
		API_URLS.organizations,
	);

	return response.data;
};
