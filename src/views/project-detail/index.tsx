'use client';

import { Tabs } from '@mantine/core';
import type { FC } from 'react';
import type { ProjectType } from '@/entities/project';
import type { ServiceType } from '@/entities/service';
import type { TeamType } from '@/entities/team';
import { computeHealthSummary } from '@/shared/lib/compute-health-summary';
import { EmptyState } from '@/shared/ui/empty-state';
import { HealthSummaryPanel } from '@/shared/ui/health-summary-panel';
import {
	PROJECT_DETAIL_LABELS,
	PROJECT_DETAIL_TABS,
} from '@/views/project-detail/constants';
import { OverviewTab } from '@/views/project-detail/ui/overview-tab';
import { ProjectHeaderSection } from '@/views/project-detail/ui/project-header-section';
import { ProjectServicesList } from '@/views/project-detail/ui/project-services-list';
import css from './index.module.css';

type ProjectDetailViewProps = {
	project: ProjectType;
	services: ServiceType[];
	team: TeamType | undefined;
};

export const ProjectDetailView: FC<ProjectDetailViewProps> = ({
	project,
	services,
	team,
}) => {
	const summary = computeHealthSummary(services);

	return (
		<div className={css.root}>
			<ProjectHeaderSection project={project} />

			<Tabs
				defaultValue={PROJECT_DETAIL_TABS.overview}
				className={css.tabs}
				keepMounted={false}
			>
				<Tabs.List>
					<Tabs.Tab value={PROJECT_DETAIL_TABS.overview}>
						{PROJECT_DETAIL_LABELS.tabOverview}
					</Tabs.Tab>
					<Tabs.Tab value={PROJECT_DETAIL_TABS.repositories}>
						{PROJECT_DETAIL_LABELS.tabRepositories}
					</Tabs.Tab>
					<Tabs.Tab value={PROJECT_DETAIL_TABS.metrics}>
						{PROJECT_DETAIL_LABELS.tabMetrics}
					</Tabs.Tab>
					<Tabs.Tab value={PROJECT_DETAIL_TABS.pipelines}>
						{PROJECT_DETAIL_LABELS.tabPipelines}
					</Tabs.Tab>
				</Tabs.List>

				<Tabs.Panel value={PROJECT_DETAIL_TABS.overview} pt='md'>
					<OverviewTab project={project} team={team} />
				</Tabs.Panel>

				<Tabs.Panel value={PROJECT_DETAIL_TABS.repositories} pt='md'>
					<ProjectServicesList services={services} />
				</Tabs.Panel>

				<Tabs.Panel value={PROJECT_DETAIL_TABS.metrics} pt='md'>
					<HealthSummaryPanel
						summary={summary}
						emptyLabel={PROJECT_DETAIL_LABELS.metricsEmpty}
					/>
				</Tabs.Panel>

				<Tabs.Panel value={PROJECT_DETAIL_TABS.pipelines} pt='md'>
					<EmptyState
						title={PROJECT_DETAIL_LABELS.pipelinesTitle}
						description={PROJECT_DETAIL_LABELS.pipelinesEmpty}
					/>
				</Tabs.Panel>
			</Tabs>
		</div>
	);
};
