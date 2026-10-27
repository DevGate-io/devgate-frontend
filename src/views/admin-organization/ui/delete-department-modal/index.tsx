'use client';

import { Button, Modal } from '@mantine/core';
import type { FC } from 'react';
import type { DepartmentType } from '@/entities/organization';
import { DELETE_DEPARTMENT_LABELS } from '@/views/admin-organization/constants';
import { countDescendants } from '@/views/admin-organization/lib/count-descendants';
import css from './index.module.css';

type DeleteDepartmentModalProps = {
	department: DepartmentType | null;
	loading: boolean;
	onClose: () => void;
	onConfirm: () => void;
};

export const DeleteDepartmentModal: FC<DeleteDepartmentModalProps> = ({
	department,
	loading,
	onClose,
	onConfirm,
}) => {
	return (
		<Modal
			opened={department != null}
			onClose={onClose}
			title={DELETE_DEPARTMENT_LABELS.title}
			radius='lg'
			centered
		>
			{department && (
				<p className={css.text}>
					{DELETE_DEPARTMENT_LABELS.confirmation(
						department.name,
						countDescendants(department),
					)}
				</p>
			)}

			<footer className={css.actions}>
				<Button
					type='button'
					variant='subtle'
					disabled={loading}
					onClick={onClose}
				>
					{DELETE_DEPARTMENT_LABELS.cancel}
				</Button>
				<Button
					type='button'
					color='danger'
					loading={loading}
					onClick={onConfirm}
				>
					{DELETE_DEPARTMENT_LABELS.confirm}
				</Button>
			</footer>
		</Modal>
	);
};
