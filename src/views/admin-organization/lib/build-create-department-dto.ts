import type { CreateDepartmentInOrganizationDtoType } from '@/shared/api/organizations/create-department';
import { trimOrUndefined } from '@/shared/lib/form-validators';
import type { DepartmentFormValuesType } from '@/views/admin-organization/types';

export const buildCreateDepartmentDto = (
	values: DepartmentFormValuesType,
	parentId?: string,
): CreateDepartmentInOrganizationDtoType => ({
	name: values.name.trim(),
	description: trimOrUndefined(values.description),
	parentId,
});
