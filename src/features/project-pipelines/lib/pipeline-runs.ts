import { isActiveRunStatus } from '@/features/project-pipelines/lib/pipeline-status';
import type { PipelineRunsEntryType } from '@/features/project-pipelines/types';

export const getEntryKey = ({
	host,
	path,
	run,
}: PipelineRunsEntryType): string => `${host}/${path}:${run.id}`;

export const getEntryByKey = (
	entries: PipelineRunsEntryType[],
	key: string | null,
): PipelineRunsEntryType | null =>
	key === null
		? null
		: (entries.find((entry) => getEntryKey(entry) === key) ?? null);

export const getActiveRunEntry = (
	entries: PipelineRunsEntryType[],
): PipelineRunsEntryType | null =>
	entries.find((entry) => isActiveRunStatus(entry.run.status)) ?? null;
