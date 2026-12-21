import type { OrganizationType } from '@/entities/organization';
import { apiClient } from '@/shared/api/client';
import type {
	CreateDepartmentInOrganizationDtoType,
	CreateOrganizationDtoType,
	UpdateDepartmentDtoType,
} from '@/shared/api/organizations/types';
import { API_URLS } from '@/shared/config/api-urls';

export const organizationsRepository = {
	// Errors are propagated on purpose: the setup gate must not redirect when the
	// backend is unavailable — only on a successful empty list.
	async list(): Promise<OrganizationType[]> {
		const response = await apiClient.get<OrganizationType[]>(
			API_URLS.organizations,
		);

		return response.data;
	},

	async create(dto: CreateOrganizationDtoType): Promise<OrganizationType> {
		const response = await apiClient.post<OrganizationType>(
			API_URLS.organizations,
			dto,
		);

		return response.data;
	},

	async createDepartment(
		organizationId: string,
		dto: CreateDepartmentInOrganizationDtoType,
	): Promise<OrganizationType> {
		const response = await apiClient.post<OrganizationType>(
			`${API_URLS.organizations}/${organizationId}/departments`,
			dto,
		);

		return response.data;
	},

	async deleteDepartment(
		organizationId: string,
		departmentId: string,
	): Promise<void> {
		await apiClient.delete(
			`${API_URLS.organizations}/${organizationId}/departments/${departmentId}`,
		);
	},

	async updateDepartment(
		organizationId: string,
		departmentId: string,
		dto: UpdateDepartmentDtoType,
	): Promise<OrganizationType> {
		const response = await apiClient.patch<OrganizationType>(
			`${API_URLS.organizations}/${organizationId}/departments/${departmentId}`,
			dto,
		);

		return response.data;
	},
};
