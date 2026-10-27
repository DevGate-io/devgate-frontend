import { ActionIcon, Group, TextInput } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import { PlusIcon, TrashIcon } from '@phosphor-icons/react';
import type { FC, PropsWithChildren } from 'react';
import { ORGANIZATION_SETUP_FORM_LABELS } from '@/features/organization-setup-form/models/organization-setup-form.constants';
import type {
	DepartmentHandlersType,
	OrganizationSetupFormStateType,
} from '@/features/organization-setup-form/types';
import css from './index.module.css';

type DepartmentItemProps = PropsWithChildren<
	DepartmentHandlersType & {
		form: UseFormReturnType<OrganizationSetupFormStateType>;
		path: string;
		listPath: string;
		index: number;
		canAddChild: boolean;
	}
>;

export const DepartmentItem: FC<DepartmentItemProps> = ({
	form,
	path,
	listPath,
	index,
	canAddChild,
	onAddDepartment,
	onRemoveDepartment,
	children,
}) => {
	const namePath = `${path}.name`;

	const handleAddChild = () => onAddDepartment(`${path}.children`);
	const handleRemove = () => onRemoveDepartment(listPath, index);

	return (
		<li className={css.item}>
			<Group gap={8} align='flex-start' wrap='nowrap'>
				<TextInput
					{...form.getInputProps(namePath)}
					key={form.key(namePath)}
					className={css.input}
					aria-label={ORGANIZATION_SETUP_FORM_LABELS.departmentName}
					placeholder={ORGANIZATION_SETUP_FORM_LABELS.departmentNamePlaceholder}
				/>

				{canAddChild && (
					<ActionIcon
						type='button'
						variant='light'
						size='input-sm'
						aria-label={ORGANIZATION_SETUP_FORM_LABELS.addSubdepartment}
						onClick={handleAddChild}
					>
						<PlusIcon aria-hidden />
					</ActionIcon>
				)}

				<ActionIcon
					type='button'
					variant='subtle'
					color='danger'
					size='input-sm'
					aria-label={ORGANIZATION_SETUP_FORM_LABELS.removeDepartment}
					onClick={handleRemove}
				>
					<TrashIcon aria-hidden />
				</ActionIcon>
			</Group>

			{children}
		</li>
	);
};
