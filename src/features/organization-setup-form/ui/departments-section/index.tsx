import { Button, Text } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import { PlusIcon } from '@phosphor-icons/react';
import type { FC } from 'react';
import {
	DEPARTMENTS_ROOT_PATH,
	ORGANIZATION_SETUP_FORM_LABELS,
} from '@/features/organization-setup-form/models/organization-setup-form.constants';
import type {
	DepartmentHandlersType,
	OrganizationSetupFormStateType,
} from '@/features/organization-setup-form/types';
import { DepartmentTree } from '@/features/organization-setup-form/ui/department-tree';
import css from './index.module.css';

type DepartmentsSectionProps = DepartmentHandlersType & {
	form: UseFormReturnType<OrganizationSetupFormStateType>;
};

export const DepartmentsSection: FC<DepartmentsSectionProps> = ({
	form,
	onAddDepartment,
	onRemoveDepartment,
}) => {
	const { departments } = form.getValues();

	const handleAddRootDepartment = () => onAddDepartment(DEPARTMENTS_ROOT_PATH);

	return (
		<>
			<Text fz='xs' c='dimmed'>
				{ORGANIZATION_SETUP_FORM_LABELS.departmentsHint}
			</Text>

			<DepartmentTree
				form={form}
				nodes={departments}
				listPath={DEPARTMENTS_ROOT_PATH}
				depth={1}
				onAddDepartment={onAddDepartment}
				onRemoveDepartment={onRemoveDepartment}
			/>

			<Button
				type='button'
				variant='light'
				className={css.addButton}
				leftSection={<PlusIcon aria-hidden />}
				onClick={handleAddRootDepartment}
			>
				{ORGANIZATION_SETUP_FORM_LABELS.addDepartment}
			</Button>
		</>
	);
};
