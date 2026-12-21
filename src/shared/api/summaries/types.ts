import type {
	SummaryLlmUsageType,
	SummaryStatus,
	SummaryTargetType,
} from '@/entities/summary';

export type SummarySourcesDtoType = {
	llm?: SummaryLlmUsageType;
	notes?: string[];
	error?: string;
	integrations_unmatched?: Array<{ service?: string; repo?: string }>;
	[source: string]: unknown;
};

export type SummaryDtoType = {
	id: string;
	target_type: SummaryTargetType;
	target_id: string;
	period_start: string;
	period_end: string;
	created_by: string;
	content: string;
	sources: SummarySourcesDtoType | null;
	status: SummaryStatus;
	created_at: string;
};

export type SummaryFiltersType = {
	targetType?: SummaryTargetType;
	targetId?: string;
};

export type CreateSummaryType = {
	targetType: SummaryTargetType;
	targetId: string;
	periodStart?: string;
	periodEnd?: string;
};
