import type { OrganizationType } from '@/entities/organization';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type CreateDepartmentInOrganizationDtoType = {
	name: string;
	description?: string;
	parentId?: string;
};

export const createDepartment = async (
	organizationId: string,
	dto: CreateDepartmentInOrganizationDtoType,
): Promise<OrganizationType> => {
	const response = await apiClient.post<OrganizationType>(
		`${API_URLS.organizations}/${organizationId}/departments`,
		dto,
	);

	return response.data;
};
