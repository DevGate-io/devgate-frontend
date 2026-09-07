'use client';

import { Button, Loader } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import { useState } from 'react';
import type { ServiceType } from '@/entities/service';
import { PROJECT_PIPELINES_LABELS } from '@/features/project-pipelines/constants';
import { usePipelineRuns } from '@/features/project-pipelines/hooks/use-pipeline-runs';
import { usePipelineStream } from '@/features/project-pipelines/hooks/use-pipeline-stream';
import {
	getActiveRunEntry,
	getEntryByKey,
	getEntryKey,
} from '@/features/project-pipelines/lib/pipeline-runs';
import { isActiveJobStatus } from '@/features/project-pipelines/lib/pipeline-status';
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
	const { entries, isLoading, isError, hasRepos, hasMatchingIntegration } =
		usePipelineRuns(services);

	const [selectedKey, setSelectedKey] = useState<string | null>(null);
	const [activeJobId, setActiveJobId] = useState<number | null>(null);

	const selectedEntry =
		getEntryByKey(entries, selectedKey) ??
		getActiveRunEntry(entries) ??
		entries[0] ??
		null;

	const stream = usePipelineStream({
		integrationId: selectedEntry?.integrationId ?? null,
		project: selectedEntry?.path ?? '',
		runId: selectedEntry?.run.id ?? null,
	});

	const jobs = stream.jobs;
	const activeJob =
		jobs.find((job) => job.id === activeJobId) ??
		jobs.find((job) => isActiveJobStatus(job.status)) ??
		jobs[0] ??
		null;

	const handleRunChange = (key: string | null) => {
		setSelectedKey(key);
		setActiveJobId(null);
	};

	const handleSelectJob = (jobId: number) => {
		setActiveJobId(jobId);
	};

	if (!hasRepos) {
		return (
			<EmptyState
				title={PROJECT_PIPELINES_LABELS.noReposTitle}
				description={PROJECT_PIPELINES_LABELS.noReposDescription}
				actions={
					<Button
						component={Link}
						href={pageConfig.catalog}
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
					value={getEntryKey(selectedEntry)}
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
