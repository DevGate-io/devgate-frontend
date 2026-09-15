import { SummaryTargetType } from '@/entities/summary';
import type { CreateSummaryType } from '@/shared/api/summaries/create-summary';
import { trimOrUndefined } from '@/shared/lib/form-validators';
import type { SummaryCreateFormStateType } from '@/views/summary-create/types';

export const buildCreateSummaryDto = (
	state: SummaryCreateFormStateType,
): CreateSummaryType => {
	const targetType = state.targetType ?? SummaryTargetType.PLATFORM;

	return {
		targetType,
		targetId:
			targetType === SummaryTargetType.PLATFORM ? '' : state.targetId.trim(),
		periodStart: trimOrUndefined(state.periodStart),
		periodEnd: trimOrUndefined(state.periodEnd),
	};
};
