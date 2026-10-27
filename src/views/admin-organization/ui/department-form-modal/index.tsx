'use client';

import { Modal } from '@mantine/core';
import type { FC } from 'react';
import type {
	DepartmentFormConfigType,
	DepartmentFormValuesType,
} from '@/views/admin-organization/types';
import { DepartmentForm } from '@/views/admin-organization/ui/department-form';

type DepartmentFormModalProps = {
	config: DepartmentFormConfigType;
	loading: boolean;
	onClose: () => void;
	onSubmit: (values: DepartmentFormValuesType) => void;
};

export const DepartmentFormModal: FC<DepartmentFormModalProps> = ({
	config,
	loading,
	onClose,
	onSubmit,
}) => {
	return (
		<Modal
			opened={config.opened}
			onClose={onClose}
			title={config.title}
			radius='xl'
			size='md'
			centered
		>
			<DepartmentForm
				key={config.formKey}
				initialValues={config.initialValues}
				submitLabel={config.submitLabel}
				loading={loading}
				onCancel={onClose}
				onSubmit={onSubmit}
			/>
		</Modal>
	);
};
