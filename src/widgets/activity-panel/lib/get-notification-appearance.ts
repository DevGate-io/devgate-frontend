import {
	DEFAULT_NOTIFICATION_APPEARANCE,
	NOTIFICATION_APPEARANCE_RULES,
} from '@/widgets/activity-panel/constants';
import type { NotificationAppearanceType } from '@/widgets/activity-panel/types';

const ACTION_SEGMENT_SEPARATOR = /[._\-\s]+/;

// `action` is a raw audit string (`service.created`, `user.role_changed`, ...);
// segment-prefix matching keeps unknown future actions mapped sensibly.
export const getNotificationAppearance = (
	action: string,
): NotificationAppearanceType => {
	const segments = action.toLowerCase().split(ACTION_SEGMENT_SEPARATOR);

	return (
		NOTIFICATION_APPEARANCE_RULES.find(({ keywords }) =>
			segments.some((segment) =>
				keywords.some((keyword) => segment.startsWith(keyword)),
			),
		) ?? DEFAULT_NOTIFICATION_APPEARANCE
	);
};
