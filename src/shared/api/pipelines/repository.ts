import type { PipelineJobType, PipelineRunType } from '@/entities/pipeline';
import { apiClient } from '@/shared/api/client';
import type {
	GetPipelineJobLogParamsType,
	GetPipelineRunsParamsType,
	PipelineRunParamsType,
} from '@/shared/api/pipelines/types';
import { API_URLS } from '@/shared/config/api-urls';

export const pipelinesRepository = {
	openRunStream(
		{ integrationId, project, runId }: PipelineRunParamsType,
		signal: AbortSignal,
	): Promise<Response> {
		const url = `/api/pipelines/${integrationId}/runs/${runId}/stream?project=${encodeURIComponent(project)}`;

		return fetch(url, { signal });
	},

	async getJobLog({
		integrationId,
		project,
		jobId,
	}: GetPipelineJobLogParamsType): Promise<string> {
		try {
			const response = await apiClient.get<string>(
				`${API_URLS.integrations}/${integrationId}/pipeline/jobs/${jobId}/log`,
				{ params: { project } },
			);

			return response.data;
		} catch (error) {
			console.error(error);

			return '';
		}
	},

	async getRunJobs({
		integrationId,
		project,
		runId,
	}: PipelineRunParamsType): Promise<PipelineJobType[]> {
		try {
			const response = await apiClient.get<PipelineJobType[]>(
				`${API_URLS.integrations}/${integrationId}/pipeline/runs/${runId}/jobs`,
				{ params: { project } },
			);

			return response.data;
		} catch (error) {
			console.error(error);

			return [];
		}
	},

	async getRuns({
		integrationId,
		project,
	}: GetPipelineRunsParamsType): Promise<PipelineRunType[]> {
		try {
			const response = await apiClient.get<PipelineRunType[]>(
				`${API_URLS.integrations}/${integrationId}/pipeline/runs`,
				{ params: { project } },
			);

			return response.data;
		} catch (error) {
			console.error(error);

			return [];
		}
	},
};
