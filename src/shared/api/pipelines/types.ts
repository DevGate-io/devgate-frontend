export type GetPipelineJobLogParamsType = {
	integrationId: string;
	project: string;
	jobId: number;
};

export type PipelineRunParamsType = {
	integrationId: string;
	project: string;
	runId: number;
};

export type GetPipelineRunsParamsType = {
	integrationId: string;
	project: string;
};
