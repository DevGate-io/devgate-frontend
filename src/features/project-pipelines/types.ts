import type {
	PipelineJobType,
	PipelineLogChunkType,
	PipelineRunType,
} from '@/entities/pipeline';

export type PipelineRunsEntryType = {
	host: string;
	path: string;
	integrationId: string;
	run: PipelineRunType;
};

export enum PipelineStreamStatus {
	IDLE = 'idle',
	CONNECTING = 'connecting',
	STREAMING = 'streaming',
	DONE = 'done',
	ERROR = 'error',
}

export type PipelineStreamEventType =
	| { type: 'run'; data: PipelineRunType }
	| { type: 'jobs'; data: PipelineJobType[] }
	| { type: 'log'; data: PipelineLogChunkType }
	| { type: 'done'; data: PipelineRunType }
	| { type: 'error'; data: { message: string } };

export type PipelineStreamStateType = {
	run: PipelineRunType | null;
	jobs: PipelineJobType[];
	logs: Record<number, string>;
	status: PipelineStreamStatus;
	errorMessage: string | null;
};

export type UsePipelineStreamParamsType = {
	integrationId: string | null;
	project: string;
	runId: number | null;
};
