import type { SummaryType } from '@/entities/summary';
import { apiClient } from '@/shared/api/client';
import { mapSummary } from '@/shared/api/summaries/lib/map-summary';
import type {
	CreateSummaryType,
	SummaryDtoType,
	SummaryFiltersType,
} from '@/shared/api/summaries/types';
import { API_URLS } from '@/shared/config/api-urls';

export const summariesRepository = {
	async list(filters: SummaryFiltersType = {}): Promise<SummaryType[]> {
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
	},

	async create(dto: CreateSummaryType): Promise<SummaryType> {
		const response = await apiClient.post<SummaryDtoType>(API_URLS.summaries, {
			target_type: dto.targetType,
			target_id: dto.targetId,
			...(dto.periodStart ? { period_start: dto.periodStart } : {}),
			...(dto.periodEnd ? { period_end: dto.periodEnd } : {}),
		});

		return mapSummary(response.data);
	},

	async regenerate(id: string): Promise<SummaryType> {
		const response = await apiClient.post<SummaryDtoType>(
			`${API_URLS.summaries}/${id}/regenerate`,
		);

		return mapSummary(response.data);
	},
};
