import type { UpdateDepartmentDtoType } from '@/shared/api/organizations/update-department';
import type { DepartmentFormValuesType } from '@/views/admin-organization/types';

// Description is always sent so that clearing the field actually clears it.
export const buildUpdateDepartmentDto = (
	values: DepartmentFormValuesType,
): UpdateDepartmentDtoType => ({
	name: values.name.trim(),
	description: values.description.trim(),
});
