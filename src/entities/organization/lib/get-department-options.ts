import type { DepartmentType, OrganizationType } from '@/entities/organization';

const getOptions = (
	departments: DepartmentType[],
	parentLabel: string,
): { value: string; label: string }[] =>
	departments.flatMap((department) => {
		const label = `${parentLabel} / ${department.name}`;

		return [
			{ value: department.id, label },
			...getOptions(department.children, label),
		];
	});

export const getDepartmentOptions = (organizations: OrganizationType[]) =>
	organizations.flatMap((organization) =>
		getOptions(organization.departments, organization.name),
	);
