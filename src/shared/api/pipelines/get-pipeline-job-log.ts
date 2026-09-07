import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type GetPipelineJobLogParamsType = {
	integrationId: string;
	project: string;
	jobId: number;
};

export const getPipelineJobLog = async ({
	integrationId,
	project,
	jobId,
}: GetPipelineJobLogParamsType): Promise<string> => {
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
};
