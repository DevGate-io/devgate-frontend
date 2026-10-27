import type { FormErrors } from '@mantine/form';
import {
	DEPARTMENTS_ROOT_PATH,
	ORGANIZATION_SETUP_FORM_VALIDATORS,
} from '@/features/organization-setup-form/models/organization-setup-form.constants';
import type {
	DepartmentFormNodeType,
	OrganizationSetupFormStateType,
} from '@/features/organization-setup-form/types';

type FieldErrorEntryType = [path: string, message: string];

// Errors are keyed by Mantine form paths (`departments.0.children.1.name`),
// which is how a function validator reaches nested list items.
const collectDepartmentErrors = (
	nodes: DepartmentFormNodeType[],
	listPath: string,
): FieldErrorEntryType[] =>
	nodes.flatMap((node, index) => {
		const nodePath = `${listPath}.${index}`;
		const nameError = ORGANIZATION_SETUP_FORM_VALIDATORS.departmentName.check(
			node.name,
		);
		const ownErrors: FieldErrorEntryType[] = nameError
			? [[`${nodePath}.name`, nameError]]
			: [];

		return [
			...ownErrors,
			...collectDepartmentErrors(node.children, `${nodePath}.children`),
		];
	});

export const validateOrganizationSetupForm = (
	values: OrganizationSetupFormStateType,
): FormErrors => {
	const nameError = ORGANIZATION_SETUP_FORM_VALIDATORS.name.check(values.name);
	const descriptionError = ORGANIZATION_SETUP_FORM_VALIDATORS.description.check(
		values.description,
	);

	return {
		...(nameError ? { name: nameError } : {}),
		...(descriptionError ? { description: descriptionError } : {}),
		...Object.fromEntries(
			collectDepartmentErrors(values.departments, DEPARTMENTS_ROOT_PATH),
		),
	};
};
