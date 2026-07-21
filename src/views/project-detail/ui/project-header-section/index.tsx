'use client';

import { Button, Modal } from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import type { FC } from 'react';
import type { ProjectType } from '@/entities/project';
import { PROJECT_DETAIL_LABELS } from '@/views/project-detail/constants';
import { useProjectHeaderSection } from '@/views/project-detail/ui/project-header-section/hooks/use-project-header-section';
import css from './index.module.css';

type ProjectHeaderSectionProps = {
	project: ProjectType;
};

export const ProjectHeaderSection: FC<ProjectHeaderSectionProps> = ({
	project,
}) => {
	const { handlers, state } = useProjectHeaderSection(project);

	return (
		<>
			<header className={css.root}>
				<div className={css.text}>
					<h1 className={css.name}>{project.name}</h1>
					{project.description && (
						<p className={css.description}>{project.description}</p>
					)}
				</div>

				<div className={css.actions}>
					<Button
						onClick={handlers.handleEdit}
						variant='light'
						color='lavender'
						size='sm'
					>
						<IconPencil aria-hidden='true' size={16} />
						{PROJECT_DETAIL_LABELS.editProject}
					</Button>

					<Button
						variant='light'
						color='danger'
						size='sm'
						onClick={handlers.handleOpenDelete}
						loading={state.isLoading}
					>
						<IconTrash aria-hidden='true' size={16} />
						{PROJECT_DETAIL_LABELS.deleteProject}
					</Button>
				</div>
			</header>

			<Modal
				opened={state.deleteOpened}
				onClose={handlers.handleCloseDelete}
				title={PROJECT_DETAIL_LABELS.deleteConfirmTitle}
				size='sm'
			>
				<p>
					{PROJECT_DETAIL_LABELS.deleteConfirmMessage.replace(
						'{name}',
						project.name,
					)}
				</p>
				<div className={css.modalActions}>
					<Button
						variant='subtle'
						onClick={handlers.handleCloseDelete}
						type='button'
					>
						{PROJECT_DETAIL_LABELS.cancel}
					</Button>
					<Button
						color='danger'
						onClick={handlers.handleConfirmDelete}
						loading={state.isLoading}
					>
						{PROJECT_DETAIL_LABELS.confirmDelete}
					</Button>
				</div>
			</Modal>
		</>
	);
};
