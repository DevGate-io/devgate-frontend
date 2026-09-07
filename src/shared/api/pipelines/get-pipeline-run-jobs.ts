import type { PipelineJobType } from '@/entities/pipeline';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type GetPipelineRunJobsParamsType = {
	integrationId: string;
	project: string;
	runId: number;
};

export const getPipelineRunJobs = async ({
	integrationId,
	project,
	runId,
}: GetPipelineRunJobsParamsType): Promise<PipelineJobType[]> => {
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
};
