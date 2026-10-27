import type { OrganizationType } from '@/entities/organization';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type CreateDepartmentDtoType = {
	name: string;
	description?: string;
	children: CreateDepartmentDtoType[];
};

export type CreateOrganizationDtoType = {
	name: string;
	description?: string;
	departments: CreateDepartmentDtoType[];
};

export const createOrganization = async (
	dto: CreateOrganizationDtoType,
): Promise<OrganizationType> => {
	const response = await apiClient.post<OrganizationType>(
		API_URLS.organizations,
		dto,
	);

	return response.data;
};
