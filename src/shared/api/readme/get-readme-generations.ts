import type { ReadmeGenerationSummaryType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const README_GENERATIONS_PAGE_SIZE = 10;

export type ReadmeGenerationsPageType = {
	items: ReadmeGenerationSummaryType[];
	total: number;
};

export type ReadmeGenerationsParamsType = {
	limit: number;
	offset: number;
};

export const getReadmeGenerations = async (
	serviceId: string,
	{ limit, offset }: ReadmeGenerationsParamsType,
): Promise<ReadmeGenerationsPageType> => {
	const response = await apiClient.get<ReadmeGenerationSummaryType[]>(
		`${API_URLS.readme}/services/${serviceId}/generations`,
		{ params: { limit, offset } },
	);
	const total = Number(response.headers['x-total-count']);

	return {
		items: response.data,
		total: Number.isFinite(total) ? total : response.data.length,
	};
};
