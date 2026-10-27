'use client';

import { useCreateDepartment } from '@/views/admin-organization/hooks/use-create-department';
import { useDeleteDepartment } from '@/views/admin-organization/hooks/use-delete-department';
import { useDepartmentModals } from '@/views/admin-organization/hooks/use-department-modals';
import { useUpdateDepartment } from '@/views/admin-organization/hooks/use-update-department';
import { buildCreateDepartmentDto } from '@/views/admin-organization/lib/build-create-department-dto';
import { buildUpdateDepartmentDto } from '@/views/admin-organization/lib/build-update-department-dto';
import { getDepartmentFormConfig } from '@/views/admin-organization/lib/get-department-form-config';
import type { DepartmentFormValuesType } from '@/views/admin-organization/types';

export const useOrganizationStructure = (organizationId: string) => {
	const { modal, handlers } = useDepartmentModals();
	const createMutation = useCreateDepartment(organizationId);
	const updateMutation = useUpdateDepartment(organizationId);
	const deleteMutation = useDeleteDepartment(organizationId);

	const closeOnSuccess = { onSuccess: handlers.handleClose };

	const handleSubmitForm = (values: DepartmentFormValuesType) => {
		if (modal.kind === 'create') {
			createMutation.mutate(
				buildCreateDepartmentDto(values, modal.parent?.id),
				closeOnSuccess,
			);
		}

		if (modal.kind === 'edit') {
			updateMutation.mutate(
				{
					departmentId: modal.department.id,
					dto: buildUpdateDepartmentDto(values),
				},
				closeOnSuccess,
			);
		}
	};

	const handleConfirmDelete = () => {
		if (modal.kind === 'delete') {
			deleteMutation.mutate(modal.department.id, closeOnSuccess);
		}
	};

	return {
		formConfig: getDepartmentFormConfig(modal),
		departmentToDelete: modal.kind === 'delete' ? modal.department : null,
		handlers: {
			...handlers,
			handleSubmitForm,
			handleConfirmDelete,
		},
		state: {
			isSaving: createMutation.isLoading || updateMutation.isLoading,
			isDeleting: deleteMutation.isLoading,
		},
	};
};
