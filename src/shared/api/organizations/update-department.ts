import type { OrganizationType } from '@/entities/organization';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type UpdateDepartmentDtoType = {
	name?: string;
	description?: string;
};

export const updateDepartment = async (
	organizationId: string,
	departmentId: string,
	dto: UpdateDepartmentDtoType,
): Promise<OrganizationType> => {
	const response = await apiClient.patch<OrganizationType>(
		`${API_URLS.organizations}/${organizationId}/departments/${departmentId}`,
		dto,
	);

	return response.data;
};
