'use client';

import { useState } from 'react';
import type { ServiceType } from '@/entities/service';
import { usePipelineRuns } from '@/features/project-pipelines/hooks/use-pipeline-runs';
import { usePipelineStream } from '@/features/project-pipelines/hooks/use-pipeline-stream';
import {
	getActiveRunEntry,
	getEntryByKey,
	getEntryKey,
} from '@/features/project-pipelines/lib/pipeline-runs';
import { isActiveJobStatus } from '@/features/project-pipelines/lib/pipeline-status';

export const useProjectPipelines = (services: ServiceType[]) => {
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

	return {
		entries,
		isLoading,
		isError,
		hasRepos,
		hasMatchingIntegration,
		selectedEntry,
		selectedEntryKey: selectedEntry ? getEntryKey(selectedEntry) : null,
		stream,
		jobs,
		activeJob,
		handleRunChange,
		handleSelectJob,
	};
};
