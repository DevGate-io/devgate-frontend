import type { DepartmentType } from '@/entities/organization';

export const countDescendants = (department: DepartmentType): number =>
	department.children.reduce(
		(total, child) => total + 1 + countDescendants(child),
		0,
	);
