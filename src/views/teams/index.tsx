'use client';

import { Button } from '@mantine/core';
import { useRouter } from 'next/navigation';
import type { FC } from 'react';
import type { ServiceType } from '@/entities/service';
import type { TeamType } from '@/entities/team';
import { pageConfig } from '@/shared/config/page.config';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { PageHeader } from '@/shared/ui/page-header';
import { TEAMS_LABELS } from '@/views/teams/constants';
import { countServicesPerTeam } from '@/views/teams/lib/count-services-per-team';
import { TeamCard } from '@/views/teams/ui/team-card';
import { TeamsToolbar } from '@/views/teams/ui/teams-toolbar';
import css from './index.module.css';

type TeamsViewProps = {
	teams: TeamType[];
	services: ServiceType[];
	departmentNames: Record<string, string>;
};

export const TeamsView: FC<TeamsViewProps> = ({
	teams,
	services,
	departmentNames,
}) => {
	const router = useRouter();
	const servicesPerTeam = countServicesPerTeam(services);

	return (
		<div className={css.root}>
			<PageHeader
				title={TEAMS_LABELS.title}
				description={TEAMS_LABELS.description}
				actions={
					<Button onClick={() => router.push(pageConfig.teams.newTeam)}>
						{TEAMS_LABELS.createTeam}
					</Button>
				}
			/>

			<TeamsToolbar />

			<ContentBuilder
				data={teams}
				emptyState={{
					title: TEAMS_LABELS.emptyTitle,
					description: TEAMS_LABELS.emptyDescription,
				}}
			>
				{(items) => (
					<ul className={css.grid}>
						{items.map((team) => (
							<li key={team.id}>
								<TeamCard
									team={team}
									servicesCount={servicesPerTeam[team.id] ?? 0}
									departmentName={departmentNames[team.departmentId ?? '']}
								/>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</div>
	);
};
