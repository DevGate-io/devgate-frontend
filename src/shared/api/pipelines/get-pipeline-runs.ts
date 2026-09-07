import type { PipelineRunType } from '@/entities/pipeline';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type GetPipelineRunsParamsType = {
	integrationId: string;
	project: string;
};

export const getPipelineRuns = async ({
	integrationId,
	project,
}: GetPipelineRunsParamsType): Promise<PipelineRunType[]> => {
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
};
