'use client';

import { Button } from '@mantine/core';
import { useRouter } from 'next/navigation';
import type { FC } from 'react';
import type { ProjectType } from '@/entities/project';
import type { ServiceType } from '@/entities/service';
import type { TeamType } from '@/entities/team';
import { pageConfig } from '@/shared/config/page.config';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { PageHeader } from '@/shared/ui/page-header';
import { PROJECTS_LABELS } from '@/views/projects/constants';
import { countServicesPerProject } from '@/views/projects/lib/count-services-per-project';
import { ProjectCard } from '@/views/projects/ui/project-card';
import { ProjectsToolbar } from '@/views/projects/ui/projects-toolbar';
import css from './index.module.css';

type ProjectsViewProps = {
	projects: ProjectType[];
	teams: TeamType[];
	services: ServiceType[];
};

export const ProjectsView: FC<ProjectsViewProps> = ({
	projects,
	teams,
	services,
}) => {
	const router = useRouter();
	const servicesPerProject = countServicesPerProject(services);
	const teamsById = Object.fromEntries(teams.map((team) => [team.id, team]));

	return (
		<div className={css.root}>
			<PageHeader
				title={PROJECTS_LABELS.title}
				description={PROJECTS_LABELS.description}
				actions={
					<Button onClick={() => router.push(pageConfig.projects.newProject)}>
						{PROJECTS_LABELS.createProject}
					</Button>
				}
			/>

			<ProjectsToolbar teams={teams} />

			<ContentBuilder
				data={projects}
				emptyState={{
					title: PROJECTS_LABELS.emptyTitle,
					description: PROJECTS_LABELS.emptyDescription,
				}}
			>
				{(items) => (
					<ul className={css.grid}>
						{items.map((project) => (
							<li key={project.id}>
								<ProjectCard
									project={project}
									team={teamsById[project.teamId]}
									servicesCount={servicesPerProject[project.id] ?? 0}
								/>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</div>
	);
};
