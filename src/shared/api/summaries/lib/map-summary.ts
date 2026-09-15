import type { SummaryType } from '@/entities/summary';
import type {
	SummaryDtoType,
	SummarySourcesDtoType,
} from '@/shared/api/summaries/types';

const mapSources = (
	sources: SummarySourcesDtoType | null,
): SummaryType['sources'] => {
	if (!sources) {
		return null;
	}

	const { integrations_unmatched: unmatched, ...rest } = sources;

	return { ...rest, integrationsUnmatched: unmatched };
};

export const mapSummary = (dto: SummaryDtoType): SummaryType => ({
	id: dto.id,
	targetType: dto.target_type,
	targetId: dto.target_id,
	periodStart: dto.period_start,
	periodEnd: dto.period_end,
	createdBy: dto.created_by,
	content: dto.content,
	sources: mapSources(dto.sources),
	status: dto.status,
	createdAt: dto.created_at,
});
