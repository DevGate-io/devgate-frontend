'use client';

import { Button, Modal } from '@mantine/core';
import type { FC } from 'react';
import { PROJECTS_LABELS } from '@/views/projects/constants';
import css from '../../index.module.css';

type ProjectCardDeleteModalProps = {
	opened: boolean;
	confirmMessage: string;
	isDeleting: boolean;
	onClose: () => void;
	onConfirm: () => void;
};

export const ProjectCardDeleteModal: FC<ProjectCardDeleteModalProps> = ({
	opened,
	confirmMessage,
	isDeleting,
	onClose,
	onConfirm,
}) => {
	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={PROJECTS_LABELS.deleteConfirmTitle}
			size='sm'
		>
			<p>{confirmMessage}</p>
			<div className={css.modalActions}>
				<Button variant='subtle' onClick={onClose} type='button'>
					{PROJECTS_LABELS.cancel}
				</Button>
				<Button color='danger' onClick={onConfirm} loading={isDeleting}>
					{PROJECTS_LABELS.confirmDelete}
				</Button>
			</div>
		</Modal>
	);
};
