import type { SummaryType } from '@/entities/summary';
import { apiClient } from '@/shared/api/client';
import { mapSummary } from '@/shared/api/summaries/lib/map-summary';
import type { SummaryDtoType } from '@/shared/api/summaries/types';
import { API_URLS } from '@/shared/config/api-urls';

export const regenerateSummary = async (id: string): Promise<SummaryType> => {
	const response = await apiClient.post<SummaryDtoType>(
		`${API_URLS.summaries}/${id}/regenerate`,
	);

	return mapSummary(response.data);
};
