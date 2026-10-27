import type { DepartmentType } from '@/entities/organization';

export type DepartmentModalStateType =
	| { kind: 'closed' }
	| { kind: 'create'; parent: DepartmentType | null }
	| { kind: 'edit'; department: DepartmentType }
	| { kind: 'delete'; department: DepartmentType };

export type DepartmentFormValuesType = {
	name: string;
	description: string;
};

export type DepartmentFormConfigType = {
	opened: boolean;
	formKey: string;
	title: string;
	submitLabel: string;
	initialValues: DepartmentFormValuesType;
};

export type DepartmentActionsType = {
	onAddChild: (parent: DepartmentType) => void;
	onEdit: (department: DepartmentType) => void;
	onDelete: (department: DepartmentType) => void;
};
