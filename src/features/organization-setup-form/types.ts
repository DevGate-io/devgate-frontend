export type DepartmentFormNodeType = {
	key: string;
	name: string;
	children: DepartmentFormNodeType[];
};

export type OrganizationSetupFormStateType = {
	name: string;
	description: string;
	departments: DepartmentFormNodeType[];
};

export type DepartmentHandlersType = {
	onAddDepartment: (listPath: string) => void;
	onRemoveDepartment: (listPath: string, index: number) => void;
};
