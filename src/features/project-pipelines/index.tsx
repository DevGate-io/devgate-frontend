'use client';

import { Button, Loader } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import type { ServiceType } from '@/entities/service';
import { PROJECT_PIPELINES_LABELS } from '@/features/project-pipelines/constants';
import { useProjectPipelines } from '@/features/project-pipelines/hooks/use-project-pipelines';
import { PipelineJobSteps } from '@/features/project-pipelines/ui/pipeline-job-steps';
import { PipelineLogViewer } from '@/features/project-pipelines/ui/pipeline-log-viewer';
import { PipelineRunHeader } from '@/features/project-pipelines/ui/pipeline-run-header';
import { PipelineRunSelect } from '@/features/project-pipelines/ui/pipeline-run-select';
import { pageConfig } from '@/shared/config/page.config';
import { EmptyState } from '@/shared/ui/empty-state';
import css from './index.module.css';

type ProjectPipelinesProps = {
	services: ServiceType[];
};

export const ProjectPipelines: FC<ProjectPipelinesProps> = ({ services }) => {
	const {
		entries,
		isLoading,
		isError,
		hasRepos,
		hasMatchingIntegration,
		selectedEntry,
		selectedEntryKey,
		stream,
		jobs,
		activeJob,
		handleRunChange,
		handleSelectJob,
	} = useProjectPipelines(services);

	if (!hasRepos) {
		return (
			<EmptyState
				title={PROJECT_PIPELINES_LABELS.noReposTitle}
				description={PROJECT_PIPELINES_LABELS.noReposDescription}
				actions={
					<Button
						component={Link}
						href={pageConfig.catalog.list}
						color='lavender'
						size='sm'
					>
						{PROJECT_PIPELINES_LABELS.noReposCta}
					</Button>
				}
			/>
		);
	}

	if (isLoading) {
		return <Loader color='lavender' size='sm' className={css.loader} />;
	}

	if (!hasMatchingIntegration) {
		return (
			<EmptyState
				title={PROJECT_PIPELINES_LABELS.noIntegrationTitle}
				description={PROJECT_PIPELINES_LABELS.noIntegrationDescription}
			/>
		);
	}

	if (isError) {
		return <EmptyState title={PROJECT_PIPELINES_LABELS.runsErrorTitle} />;
	}

	if (!selectedEntry) {
		return (
			<EmptyState
				title={PROJECT_PIPELINES_LABELS.noRunsTitle}
				description={PROJECT_PIPELINES_LABELS.noRunsDescription}
			/>
		);
	}

	return (
		<section
			className={css.root}
			aria-label={PROJECT_PIPELINES_LABELS.logTitle}
		>
			<header className={css.head}>
				<PipelineRunSelect
					entries={entries}
					value={selectedEntryKey}
					onChange={handleRunChange}
				/>
			</header>

			<PipelineRunHeader run={stream.run ?? selectedEntry.run} />

			<div className={css.body}>
				<PipelineJobSteps
					jobs={jobs}
					activeJobId={activeJob?.id ?? null}
					onSelectJob={handleSelectJob}
				/>
				<PipelineLogViewer
					job={activeJob}
					streamedLog={activeJob ? stream.logs[activeJob.id] : undefined}
					streamStatus={stream.status}
					errorMessage={stream.errorMessage}
					integrationId={selectedEntry.integrationId}
					project={selectedEntry.path}
				/>
			</div>
		</section>
	);
};
