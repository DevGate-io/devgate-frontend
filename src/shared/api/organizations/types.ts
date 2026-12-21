export type CreateDepartmentInOrganizationDtoType = {
	name: string;
	description?: string;
	parentId?: string;
};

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

export type UpdateDepartmentDtoType = {
	name?: string;
	description?: string;
};
