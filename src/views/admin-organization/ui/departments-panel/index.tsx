import { Button } from '@mantine/core';
import { PlusIcon } from '@phosphor-icons/react';
import { type FC, useId } from 'react';
import type { DepartmentType } from '@/entities/organization';
import { EmptyState } from '@/shared/ui/empty-state';
import { ADMIN_ORGANIZATION_LABELS } from '@/views/admin-organization/constants';
import type { DepartmentActionsType } from '@/views/admin-organization/types';
import { DepartmentTree } from '@/views/admin-organization/ui/department-tree';
import css from './index.module.css';

type DepartmentsPanelProps = DepartmentActionsType & {
	departments: DepartmentType[];
	onAddRoot: () => void;
};

export const DepartmentsPanel: FC<DepartmentsPanelProps> = ({
	departments,
	onAddRoot,
	onAddChild,
	onEdit,
	onDelete,
}) => {
	const headingId = useId();

	return (
		<section className={css.root} aria-labelledby={headingId}>
			<header className={css.head}>
				<hgroup className={css.heading}>
					<h2 id={headingId} className={css.title}>
						{ADMIN_ORGANIZATION_LABELS.departmentsTitle}
					</h2>
					<p className={css.description}>
						{ADMIN_ORGANIZATION_LABELS.departmentsDescription}
					</p>
				</hgroup>

				<Button
					type='button'
					radius='md'
					size='sm'
					leftSection={<PlusIcon aria-hidden />}
					onClick={onAddRoot}
				>
					{ADMIN_ORGANIZATION_LABELS.addDepartment}
				</Button>
			</header>

			{departments.length > 0 ? (
				<DepartmentTree
					departments={departments}
					depth={1}
					onAddChild={onAddChild}
					onEdit={onEdit}
					onDelete={onDelete}
				/>
			) : (
				<EmptyState
					variant='inline'
					title={ADMIN_ORGANIZATION_LABELS.departmentsEmpty}
				/>
			)}
		</section>
	);
};
