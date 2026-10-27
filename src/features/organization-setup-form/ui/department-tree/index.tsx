import type { UseFormReturnType } from '@mantine/form';
import clsx from 'clsx';
import type { FC } from 'react';
import { MAX_DEPARTMENT_DEPTH } from '@/features/organization-setup-form/models/organization-setup-form.constants';
import type {
	DepartmentFormNodeType,
	DepartmentHandlersType,
	OrganizationSetupFormStateType,
} from '@/features/organization-setup-form/types';
import { DepartmentItem } from '@/features/organization-setup-form/ui/department-item';
import css from './index.module.css';

type DepartmentTreeProps = DepartmentHandlersType & {
	form: UseFormReturnType<OrganizationSetupFormStateType>;
	nodes: DepartmentFormNodeType[];
	listPath: string;
	depth: number;
};

export const DepartmentTree: FC<DepartmentTreeProps> = ({
	form,
	nodes,
	listPath,
	depth,
	onAddDepartment,
	onRemoveDepartment,
}) => {
	if (nodes.length === 0) return null;

	return (
		<ul className={clsx(css.list, depth > 1 && css.nested)}>
			{nodes.map((node, index) => {
				const nodePath = `${listPath}.${index}`;

				return (
					<DepartmentItem
						key={node.key}
						form={form}
						path={nodePath}
						listPath={listPath}
						index={index}
						canAddChild={depth < MAX_DEPARTMENT_DEPTH}
						onAddDepartment={onAddDepartment}
						onRemoveDepartment={onRemoveDepartment}
					>
						<DepartmentTree
							form={form}
							nodes={node.children}
							listPath={`${nodePath}.children`}
							depth={depth + 1}
							onAddDepartment={onAddDepartment}
							onRemoveDepartment={onRemoveDepartment}
						/>
					</DepartmentItem>
				);
			})}
		</ul>
	);
};
