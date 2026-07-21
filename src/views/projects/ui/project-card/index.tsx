'use client';

import { ActionIcon, Badge, Button, Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type FC, useCallback } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import type { ProjectType } from '@/entities/project';
import type { TeamType } from '@/entities/team';
import { deleteProject } from '@/shared/api/projects/delete-project';
import { PROJECT_QUERY_KEYS } from '@/shared/api/projects/query-keys';
import { pageConfig } from '@/shared/config/page.config';
import { formatDate } from '@/shared/lib/format-date';
import {
	formatRussianCount,
	RUSSIAN_PLURAL_FORMS,
} from '@/shared/lib/format-russian-count';
import { PROJECTS_LABELS } from '@/views/projects/constants';
import css from './index.module.css';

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
	const router = useRouter();
	const queryClient = useQueryClient();
	const [opened, { open, close }] = useDisclosure(false);

	const deleteMutation = useMutation(() => deleteProject(project.id), {
		onSuccess: async () => {
			notifications.show({
				color: 'green',
				title: PROJECTS_LABELS.deleteSuccessTitle,
				message: PROJECTS_LABELS.deleteSuccessMessage,
			});
			await queryClient.invalidateQueries([PROJECT_QUERY_KEYS.LIST]);
			router.refresh();
		},
		onError: (error) => {
			notifications.show({
				color: 'danger',
				title: PROJECTS_LABELS.deleteErrorTitle,
				message:
					error instanceof Error ? error.message : PROJECTS_LABELS.deleteError,
			});
		},
	});

	const handleDelete = useCallback(() => {
		close();
		deleteMutation.mutate();
	}, [close, deleteMutation]);

	return (
		<>
			<article className={css.root}>
				<header className={css.head}>
					<h2 className={css.name}>
						<Link
							className={css.nameLink}
							href={pageConfig.project(project.id)}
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
						{team?.name ?? project.teamId}
					</Badge>
				</header>

				{project.description && (
					<p className={css.description}>{project.description}</p>
				)}

				<dl className={css.meta}>
					<div className={css.metaItem}>
						<dt className={css.metaLabel}>{PROJECTS_LABELS.servicesCount}</dt>
						<dd className={css.metaValue}>
							{formatRussianCount(servicesCount, RUSSIAN_PLURAL_FORMS.services)}
						</dd>
					</div>
					<div className={css.metaItem}>
						<dt className={css.metaLabel}>{PROJECTS_LABELS.createdAt}</dt>
						<dd className={css.metaValue}>
							<time dateTime={project.createdAt}>
								{formatDate(project.createdAt)}
							</time>
						</dd>
					</div>
				</dl>

				<div className={css.actions}>
					<Button
						onClick={() => router.push(pageConfig.projectEdit(project.id))}
						variant='subtle'
						color='gray'
						size='compact-sm'
					>
						<IconPencil aria-hidden='true' size={16} />
						{PROJECTS_LABELS.editProject}
					</Button>

					<ActionIcon
						variant='subtle'
						color='danger'
						aria-label={PROJECTS_LABELS.deleteProject}
						onClick={open}
						loading={deleteMutation.isLoading}
					>
						<IconTrash aria-hidden='true' size={16} />
					</ActionIcon>
				</div>
			</article>

			<Modal
				opened={opened}
				onClose={close}
				title={PROJECTS_LABELS.deleteConfirmTitle}
				size='sm'
			>
				<p>
					{PROJECTS_LABELS.deleteConfirmMessage.replace('{name}', project.name)}
				</p>
				<div className={css.modalActions}>
					<Button variant='subtle' onClick={close} type='button'>
						{PROJECTS_LABELS.cancel}
					</Button>
					<Button
						color='danger'
						onClick={handleDelete}
						loading={deleteMutation.isLoading}
					>
						{PROJECTS_LABELS.confirmDelete}
					</Button>
				</div>
			</Modal>
		</>
	);
};
