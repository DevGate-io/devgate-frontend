'use client';

import { Badge } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import type { ProjectType } from '@/entities/project';
import type { TeamType } from '@/entities/team';
import { pageConfig } from '@/shared/config/page.config';
import { PROJECTS_LABELS } from '@/views/projects/constants';
import { useProjectCard } from '@/views/projects/hooks/use-project-card';
import css from './index.module.css';
import { ProjectCardActions } from './ui/project-card-actions';
import { ProjectCardDeleteModal } from './ui/project-card-delete-modal';

type ProjectCardProps = {
	project: ProjectType;
	team: TeamType | undefined;
	servicesCount: number;
};

export const ProjectCard: FC<ProjectCardProps> = ({
	project,
	team,
	servicesCount,
}) => {
	const { state, handlers } = useProjectCard({
		project,
		team,
		servicesCount,
	});

	return (
		<>
			<article className={css.root}>
				<header className={css.head}>
					<h2 className={css.name}>
						<Link
							className={css.nameLink}
							href={pageConfig.projects.project(project.id)}
						>
							{project.name}
						</Link>
					</h2>
					<Badge
						variant='light'
						color='lavender'
						radius='sm'
						className={css.teamBadge}
					>
						{state.teamLabel}
					</Badge>
				</header>

				{project.description && (
					<p className={css.description}>{project.description}</p>
				)}

				<dl className={css.meta}>
					<div className={css.metaItem}>
						<dt className={css.metaLabel}>{PROJECTS_LABELS.servicesCount}</dt>
						<dd className={css.metaValue}>{state.servicesLabel}</dd>
					</div>
					<div className={css.metaItem}>
						<dt className={css.metaLabel}>{PROJECTS_LABELS.createdAt}</dt>
						<dd className={css.metaValue}>
							<time dateTime={project.createdAt}>{state.createdDateLabel}</time>
						</dd>
					</div>
				</dl>

				<ProjectCardActions
					isDeleting={state.isDeleting}
					onEdit={handlers.handleEdit}
					onOpenDelete={handlers.handleOpenDelete}
				/>
			</article>

			<ProjectCardDeleteModal
				opened={state.deleteOpened}
				confirmMessage={state.deleteConfirmMessage}
				isDeleting={state.isDeleting}
				onClose={handlers.handleCloseDelete}
				onConfirm={handlers.handleConfirmDelete}
			/>
		</>
	);
};
