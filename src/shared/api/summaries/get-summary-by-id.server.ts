import type { SummaryType } from '@/entities/summary';
import { apiClient } from '@/shared/api/client.server';
import { mapSummary } from '@/shared/api/summaries/lib/map-summary';
import type { SummaryDtoType } from '@/shared/api/summaries/types';
import { API_URLS } from '@/shared/config/api-urls';

export const getSummaryById = async (
	id: string,
): Promise<SummaryType | null> => {
	try {
		const response = await apiClient.get<SummaryDtoType>(
			`${API_URLS.summaries}/${id}`,
		);

		return mapSummary(response.data);
	} catch (error) {
		console.error(error);
		return null;
	}
};
