'use client';

import type { FC } from 'react';
import type { OrganizationType } from '@/entities/organization';
import { useOrganizationStructure } from '@/views/admin-organization/hooks/use-organization-structure';
import { DeleteDepartmentModal } from '@/views/admin-organization/ui/delete-department-modal';
import { DepartmentFormModal } from '@/views/admin-organization/ui/department-form-modal';
import { DepartmentsPanel } from '@/views/admin-organization/ui/departments-panel';

type OrganizationStructureProps = {
	organization: OrganizationType;
};

export const OrganizationStructure: FC<OrganizationStructureProps> = ({
	organization,
}) => {
	const { formConfig, departmentToDelete, handlers, state } =
		useOrganizationStructure(organization.id);

	const handleAddRoot = () => handlers.handleOpenCreate(null);

	return (
		<>
			<DepartmentsPanel
				departments={organization.departments}
				onAddRoot={handleAddRoot}
				onAddChild={handlers.handleOpenCreate}
				onEdit={handlers.handleOpenEdit}
				onDelete={handlers.handleOpenDelete}
			/>

			<DepartmentFormModal
				config={formConfig}
				loading={state.isSaving}
				onClose={handlers.handleClose}
				onSubmit={handlers.handleSubmitForm}
			/>

			<DeleteDepartmentModal
				department={departmentToDelete}
				loading={state.isDeleting}
				onClose={handlers.handleClose}
				onConfirm={handlers.handleConfirmDelete}
			/>
		</>
	);
};
