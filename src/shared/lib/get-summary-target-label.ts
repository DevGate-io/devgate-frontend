import { SummaryTargetType } from '@/entities/summary';
import { SUMMARY_TARGET_TYPE_LABEL } from '@/entities/summary/labels';

export const getSummaryTargetLabel = (
	targetType: SummaryTargetType,
	targetId: string,
	targetLabelById: Record<string, string>,
): string => {
	if (targetType === SummaryTargetType.PLATFORM) {
		return SUMMARY_TARGET_TYPE_LABEL[SummaryTargetType.PLATFORM];
	}
	return targetLabelById[targetId] ?? targetId;
};
