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
