import type {
	DepartmentFormNodeType,
	OrganizationSetupFormStateType,
} from '@/features/organization-setup-form/types';
import type {
	CreateDepartmentDtoType,
	CreateOrganizationDtoType,
} from '@/shared/api/organizations/create-organization';
import { trimOrUndefined } from '@/shared/lib/form-validators';

const buildDepartmentDto = (
	node: DepartmentFormNodeType,
): CreateDepartmentDtoType => ({
	name: node.name.trim(),
	children: node.children.map(buildDepartmentDto),
});

export const buildCreateOrganizationDto = (
	state: OrganizationSetupFormStateType,
): CreateOrganizationDtoType => ({
	name: state.name.trim(),
	description: trimOrUndefined(state.description),
	departments: state.departments.map(buildDepartmentDto),
});
