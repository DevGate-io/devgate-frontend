'use client';

import { ActionIcon, Button } from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import type { FC } from 'react';
import { PROJECTS_LABELS } from '@/views/projects/constants';
import css from '../../index.module.css';

type ProjectCardActionsProps = {
	isDeleting: boolean;
	onEdit: () => void;
	onOpenDelete: () => void;
};

export const ProjectCardActions: FC<ProjectCardActionsProps> = ({
	isDeleting,
	onEdit,
	onOpenDelete,
}) => {
	return (
		<div className={css.actions}>
			<Button onClick={onEdit} variant='subtle' color='gray' size='compact-sm'>
				<IconPencil aria-hidden='true' size={16} />
				{PROJECTS_LABELS.editProject}
			</Button>

			<ActionIcon
				variant='subtle'
				color='danger'
				aria-label={PROJECTS_LABELS.deleteProject}
				onClick={onOpenDelete}
				loading={isDeleting}
			>
				<IconTrash aria-hidden='true' size={16} />
			</ActionIcon>
		</div>
	);
};
