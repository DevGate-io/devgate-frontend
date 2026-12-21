'use client';

import { Button, Modal } from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import type { FC } from 'react';
import {
	getTeamDepartmentLabel,
	TEAM_DEPARTMENT_LABELS,
	type TeamType,
} from '@/entities/team';
import { formatDate } from '@/shared/lib/format-date';
import { TEAM_DETAIL_LABELS } from '@/views/team-detail/constants';
import { useTeamHeaderSection } from '@/views/team-detail/ui/team-header-section/hooks/use-team-header-section';
import css from './index.module.css';

type TeamHeaderSectionProps = {
	team: TeamType;
	departmentName?: string;
};

export const TeamHeaderSection: FC<TeamHeaderSectionProps> = ({
	team,
	departmentName,
}) => {
	const { handlers, state } = useTeamHeaderSection(team);

	return (
		<>
			<header className={css.root}>
				<div className={css.text}>
					<h1 className={css.name}>{team.name}</h1>
					{team.description && (
						<p className={css.description}>{team.description}</p>
					)}
					<dl className={css.meta}>
						<div className={css.metaItem}>
							<dt className={css.metaLabel}>slug</dt>
							<dd className={css.metaValue}>{team.slug}</dd>
						</div>
						<div className={css.metaItem}>
							<dt className={css.metaLabel}>{TEAM_DEPARTMENT_LABELS.label}</dt>
							<dd className={css.metaValue}>
								{getTeamDepartmentLabel(team.departmentId, departmentName)}
							</dd>
						</div>
						<div className={css.metaItem}>
							<dt className={css.metaLabel}>создана</dt>
							<dd className={css.metaValue}>
								<time dateTime={team.createdAt}>
									{formatDate(team.createdAt)}
								</time>
							</dd>
						</div>
					</dl>
				</div>

				<div className={css.actions}>
					<Button
						onClick={handlers.handleEdit}
						variant='light'
						color='lavender'
						size='sm'
					>
						<IconPencil aria-hidden='true' size={16} />
						{TEAM_DETAIL_LABELS.editTeam}
					</Button>

					<Button
						variant='light'
						color='danger'
						size='sm'
						onClick={handlers.handleOpenDelete}
						loading={state.isLoading}
					>
						<IconTrash aria-hidden='true' size={16} />
						{TEAM_DETAIL_LABELS.deleteTeam}
					</Button>
				</div>
			</header>

			<Modal
				opened={state.deleteOpened}
				onClose={handlers.handleCloseDelete}
				title={TEAM_DETAIL_LABELS.deleteConfirmTitle}
				size='sm'
			>
				<p>{state.deleteConfirmMessage}</p>
				<div className={css.modalActions}>
					<Button
						variant='subtle'
						onClick={handlers.handleCloseDelete}
						type='button'
					>
						Отмена
					</Button>
					<Button
						color='danger'
						onClick={handlers.handleConfirmDelete}
						loading={state.isLoading}
					>
						Удалить
					</Button>
				</div>
			</Modal>
		</>
	);
};
