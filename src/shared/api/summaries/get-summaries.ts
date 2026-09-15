import type { SummaryType } from '@/entities/summary';
import { apiClient } from '@/shared/api/client';
import { mapSummary } from '@/shared/api/summaries/lib/map-summary';
import type {
	SummaryDtoType,
	SummaryFiltersType,
} from '@/shared/api/summaries/types';
import { API_URLS } from '@/shared/config/api-urls';

export const getSummaries = async (
	filters: SummaryFiltersType = {},
): Promise<SummaryType[]> => {
	const params = new URLSearchParams();
	if (filters.targetType) {
		params.set('target_type', filters.targetType);
	}
	if (filters.targetId) {
		params.set('target_id', filters.targetId);
	}
	const query = params.toString();

	try {
		const response = await apiClient.get<SummaryDtoType[]>(
			`${API_URLS.summaries}${query ? `?${query}` : ''}`,
		);

		return response.data.map(mapSummary);
	} catch (error) {
		console.error(error);
		return [];
	}
};
