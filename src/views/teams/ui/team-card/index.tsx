'use client';

import { ActionIcon, Button, Modal } from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import Link from 'next/link';
import type { FC } from 'react';
import { getTeamDepartmentLabel, type TeamType } from '@/entities/team';
import { pageConfig } from '@/shared/config/page.config';
import { TEAMS_LABELS } from '@/views/teams/constants';
import { useTeamCard } from '@/views/teams/hooks/use-team-card';
import { TeamCardMeta } from '@/views/teams/ui/team-card/ui/team-card-meta';
import css from './index.module.css';

type TeamCardProps = {
	team: TeamType;
	servicesCount: number;
	departmentName?: string;
};

export const TeamCard: FC<TeamCardProps> = ({
	team,
	servicesCount,
	departmentName,
}) => {
	const { state, handlers } = useTeamCard(team, servicesCount);

	return (
		<>
			<article className={css.root}>
				<header className={css.head}>
					<h2 className={css.name}>
						<Link
							className={css.nameLink}
							href={pageConfig.teams.team(team.id)}
						>
							{team.name}
						</Link>
					</h2>
				</header>

				{team.description && (
					<p className={css.description}>{team.description}</p>
				)}

				<TeamCardMeta
					departmentName={getTeamDepartmentLabel(
						team.departmentId,
						departmentName,
					)}
					membersLabel={state.membersLabel}
					ownersCount={state.ownersCount}
					servicesLabel={state.servicesLabel}
					createdDateLabel={state.createdDateLabel}
					createdAt={team.createdAt}
				/>

				<div className={css.actions}>
					<Button
						onClick={handlers.handleEdit}
						variant='subtle'
						color='gray'
						size='compact-sm'
					>
						<IconPencil aria-hidden='true' size={16} />
						{TEAMS_LABELS.editTeam}
					</Button>

					<ActionIcon
						variant='subtle'
						color='danger'
						aria-label={TEAMS_LABELS.deleteTeam}
						onClick={handlers.handleOpenDelete}
						loading={state.isDeleting}
					>
						<IconTrash aria-hidden='true' size={16} />
					</ActionIcon>
				</div>
			</article>

			<Modal
				opened={state.deleteOpened}
				onClose={handlers.handleCloseDelete}
				title={TEAMS_LABELS.deleteConfirmTitle}
				size='sm'
			>
				<p>{state.deleteConfirmMessage}</p>
				<div className={css.modalActions}>
					<Button
						variant='subtle'
						onClick={handlers.handleCloseDelete}
						type='button'
					>
						{TEAMS_LABELS.cancel}
					</Button>
					<Button
						color='danger'
						onClick={handlers.handleConfirmDelete}
						loading={state.isDeleting}
					>
						{TEAMS_LABELS.confirmDelete}
					</Button>
				</div>
			</Modal>
		</>
	);
};
