import {
	PIPELINE_ACTIVE_JOB_STATUSES,
	PIPELINE_ACTIVE_RUN_STATUSES,
	PIPELINE_CONCLUSION_LABEL,
	PIPELINE_RUN_STATUS_LABEL,
	PIPELINE_STATUS_BADGE_COLOR,
} from '@/features/project-pipelines/constants';

export const isActiveRunStatus = (status: string): boolean =>
	PIPELINE_ACTIVE_RUN_STATUSES.includes(
		status as (typeof PIPELINE_ACTIVE_RUN_STATUSES)[number],
	);

export const isActiveJobStatus = (status: string): boolean =>
	PIPELINE_ACTIVE_JOB_STATUSES.includes(
		status as (typeof PIPELINE_ACTIVE_JOB_STATUSES)[number],
	);

export const getPipelineStatusLabel = (
	status: string,
	conclusion?: string | null,
): string => {
	if (conclusion && PIPELINE_CONCLUSION_LABEL[conclusion]) {
		return PIPELINE_CONCLUSION_LABEL[conclusion];
	}

	return PIPELINE_RUN_STATUS_LABEL[status] ?? status;
};

export const getPipelineStatusBadgeColor = (
	status: string,
	conclusion?: string | null,
): string => {
	if (conclusion && PIPELINE_STATUS_BADGE_COLOR[conclusion]) {
		return PIPELINE_STATUS_BADGE_COLOR[conclusion];
	}

	return PIPELINE_STATUS_BADGE_COLOR[status] ?? 'gray';
};
