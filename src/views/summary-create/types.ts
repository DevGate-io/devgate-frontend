import type { SummaryTargetType } from '@/entities/summary';

export type SummaryCreateFormStateType = {
	targetType: SummaryTargetType | null;
	targetId: string;
	periodStart: string;
	periodEnd: string;
};
