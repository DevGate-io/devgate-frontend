export enum PipelineRunStatus {
	QUEUED = 'queued',
	IN_PROGRESS = 'in_progress',
	PENDING = 'pending',
	REQUESTED = 'requested',
	WAITING = 'waiting',
	COMPLETED = 'completed',
}

export enum PipelineJobStatus {
	QUEUED = 'queued',
	IN_PROGRESS = 'in_progress',
	WAITING = 'waiting',
	COMPLETED = 'completed',
}

export enum PipelineConclusion {
	SUCCESS = 'success',
	FAILURE = 'failure',
	CANCELLED = 'cancelled',
	SKIPPED = 'skipped',
	NEUTRAL = 'neutral',
	TIMED_OUT = 'timed_out',
	ACTION_REQUIRED = 'action_required',
	STARTUP_FAILURE = 'startup_failure',
	STALE = 'stale',
}

export type PipelineStepType = {
	name: string;
	number: number;
	status: string;
	conclusion: string | null;
	startedAt: string | null;
	completedAt: string | null;
};

export type PipelineJobType = {
	id: number;
	name: string;
	status: string;
	conclusion: string | null;
	startedAt: string | null;
	completedAt: string | null;
	steps: PipelineStepType[];
};

export type PipelineRunType = {
	id: number;
	name: string;
	runNumber: number;
	event: string;
	status: string;
	conclusion: string | null;
	headBranch: string;
	headSha: string;
	createdAt: string;
	updatedAt: string;
	htmlUrl: string;
};

export type PipelineLogChunkType = {
	jobId: number;
	content: string;
};
