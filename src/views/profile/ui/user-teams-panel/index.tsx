import { Badge } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import type { TeamRole, TeamType } from '@/entities/team';
import { pageConfig } from '@/shared/config/page.config';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { EmptyState } from '@/shared/ui/empty-state';
import { PROFILE_LABELS } from '@/views/profile/constants';
import { ROLE_COLOR, ROLE_LABEL } from '@/views/team-detail/constants';
import css from './index.module.css';

type UserTeamsPanelProps = {
	teams: Array<{ team: TeamType; role: TeamRole }>;
	isCurrentUser: boolean;
};

export const UserTeamsPanel: FC<UserTeamsPanelProps> = ({
	teams,
	isCurrentUser,
}) => {
	const title = isCurrentUser
		? PROFILE_LABELS.myTeamsTitle
		: PROFILE_LABELS.teamsTitle;

	const emptyText = isCurrentUser
		? PROFILE_LABELS.myTeamsEmpty
		: PROFILE_LABELS.teamsEmpty;

	return (
		<section className={css.root}>
			<h2 className={css.title}>{title}</h2>

			<ContentBuilder
				data={teams}
				empty={<EmptyState variant='inline' title={emptyText} />}
			>
				{(items) => (
					<ul className={css.list}>
						{items.map(({ team, role }) => (
							<li key={team.id} className={css.item}>
								<Link
									className={css.link}
									href={pageConfig.teams.team(team.id)}
								>
									<span className={css.name}>{team.name}</span>
									<span className={css.slug}>{team.slug}</span>
								</Link>
								<Badge
									variant='light'
									color={ROLE_COLOR[role]}
									radius='sm'
									size='sm'
								>
									{ROLE_LABEL[role]}
								</Badge>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</section>
	);
};
