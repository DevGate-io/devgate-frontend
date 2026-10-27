import clsx from 'clsx';
import type { FC } from 'react';
import {
	type DepartmentType,
	MAX_DEPARTMENT_DEPTH,
} from '@/entities/organization';
import type { DepartmentActionsType } from '@/views/admin-organization/types';
import { DepartmentNode } from '@/views/admin-organization/ui/department-node';
import css from './index.module.css';

type DepartmentTreeProps = DepartmentActionsType & {
	departments: DepartmentType[];
	depth: number;
};

export const DepartmentTree: FC<DepartmentTreeProps> = ({
	departments,
	depth,
	onAddChild,
	onEdit,
	onDelete,
}) => {
	if (departments.length === 0) return null;

	return (
		<ul className={clsx(css.list, depth > 1 && css.nested)}>
			{departments.map((department) => (
				<DepartmentNode
					key={department.id}
					department={department}
					canAddChild={depth < MAX_DEPARTMENT_DEPTH}
					onAddChild={onAddChild}
					onEdit={onEdit}
					onDelete={onDelete}
				>
					<DepartmentTree
						departments={department.children}
						depth={depth + 1}
						onAddChild={onAddChild}
						onEdit={onEdit}
						onDelete={onDelete}
					/>
				</DepartmentNode>
			))}
		</ul>
	);
};
