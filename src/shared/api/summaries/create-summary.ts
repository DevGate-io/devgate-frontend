import type { SummaryTargetType, SummaryType } from '@/entities/summary';
import { apiClient } from '@/shared/api/client';
import { mapSummary } from '@/shared/api/summaries/lib/map-summary';
import type { SummaryDtoType } from '@/shared/api/summaries/types';
import { API_URLS } from '@/shared/config/api-urls';

export type CreateSummaryType = {
	targetType: SummaryTargetType;
	targetId: string;
	periodStart?: string;
	periodEnd?: string;
};

export const createSummary = async (
	dto: CreateSummaryType,
): Promise<SummaryType> => {
	const response = await apiClient.post<SummaryDtoType>(API_URLS.summaries, {
		target_type: dto.targetType,
		target_id: dto.targetId,
		...(dto.periodStart ? { period_start: dto.periodStart } : {}),
		...(dto.periodEnd ? { period_end: dto.periodEnd } : {}),
	});

	return mapSummary(response.data);
};
