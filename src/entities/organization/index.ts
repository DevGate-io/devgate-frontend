export const MAX_DEPARTMENT_DEPTH = 3;

// Backend limits shared by an organization and its departments.
export const ORGANIZATION_NAME_MAX_LENGTH = 255;
export const ORGANIZATION_DESCRIPTION_MAX_LENGTH = 1000;

export type DepartmentType = {
	id: string;
	parentId: string | null;
	name: string;
	description: string;
	children: DepartmentType[];
};

export type OrganizationType = {
	id: string;
	name: string;
	description: string;
	createdAt: string;
	departments: DepartmentType[];
};
