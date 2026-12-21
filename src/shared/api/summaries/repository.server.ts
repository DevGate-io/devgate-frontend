import type { SummaryType } from '@/entities/summary';
import { apiClient } from '@/shared/api/client.server';
import { mapSummary } from '@/shared/api/summaries/lib/map-summary';
import type { SummaryDtoType } from '@/shared/api/summaries/types';
import { API_URLS } from '@/shared/config/api-urls';

export const summariesServerRepository = {
	async list(): Promise<SummaryType[]> {
		try {
			const response = await apiClient.get<SummaryDtoType[]>(
				API_URLS.summaries,
			);

			return response.data.map(mapSummary);
		} catch (error) {
			console.error(error);
			return [];
		}
	},

	async getById(id: string): Promise<SummaryType | null> {
		try {
			const response = await apiClient.get<SummaryDtoType>(
				`${API_URLS.summaries}/${id}`,
			);

			return mapSummary(response.data);
		} catch (error) {
			console.error(error);
			return null;
		}
	},
};
