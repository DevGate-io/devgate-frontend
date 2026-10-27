import { ActionIcon, Group } from '@mantine/core';
import { PencilSimpleIcon, PlusIcon, TrashIcon } from '@phosphor-icons/react';
import type { FC, PropsWithChildren } from 'react';
import type { DepartmentType } from '@/entities/organization';
import { ADMIN_ORGANIZATION_LABELS } from '@/views/admin-organization/constants';
import type { DepartmentActionsType } from '@/views/admin-organization/types';
import css from './index.module.css';

type DepartmentNodeProps = PropsWithChildren<
	DepartmentActionsType & {
		department: DepartmentType;
		canAddChild: boolean;
	}
>;

export const DepartmentNode: FC<DepartmentNodeProps> = ({
	department,
	canAddChild,
	onAddChild,
	onEdit,
	onDelete,
	children,
}) => {
	const handleAddChild = () => onAddChild(department);
	const handleEdit = () => onEdit(department);
	const handleDelete = () => onDelete(department);

	return (
		<li className={css.item}>
			<article className={css.card}>
				<header className={css.text}>
					<h3 className={css.name}>{department.name}</h3>
					{department.description && (
						<p className={css.description}>{department.description}</p>
					)}
				</header>

				<Group gap={4} wrap='nowrap'>
					{canAddChild && (
						<ActionIcon
							type='button'
							variant='subtle'
							aria-label={ADMIN_ORGANIZATION_LABELS.addSubdepartment(
								department.name,
							)}
							onClick={handleAddChild}
						>
							<PlusIcon aria-hidden />
						</ActionIcon>
					)}

					<ActionIcon
						type='button'
						variant='subtle'
						aria-label={ADMIN_ORGANIZATION_LABELS.editDepartment(
							department.name,
						)}
						onClick={handleEdit}
					>
						<PencilSimpleIcon aria-hidden />
					</ActionIcon>

					<ActionIcon
						type='button'
						variant='subtle'
						color='danger'
						aria-label={ADMIN_ORGANIZATION_LABELS.deleteDepartment(
							department.name,
						)}
						onClick={handleDelete}
					>
						<TrashIcon aria-hidden />
					</ActionIcon>
				</Group>
			</article>

			{children}
		</li>
	);
};
