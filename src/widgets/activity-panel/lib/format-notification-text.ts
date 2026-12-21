import { getAuditActionLabel } from '@/entities/audit-event/labels';
import type { NotificationType } from '@/entities/notification';
import { README_RUN_NOTIFICATION_LABELS } from '@/widgets/activity-panel/notification-constants';

export const formatNotificationText = (
	notification: NotificationType,
): string => {
	const actionLabel =
		README_RUN_NOTIFICATION_LABELS.get(notification.action) ??
		getAuditActionLabel(notification.action);

	return notification.targetLabel
		? `${actionLabel} · ${notification.targetLabel}`
		: actionLabel;
};
