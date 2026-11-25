import { getAuditActionLabel } from '@/entities/audit-event/labels';
import type { NotificationType } from '@/entities/notification';

export const formatNotificationText = (
	notification: NotificationType,
): string => {
	const actionLabel = getAuditActionLabel(notification.action);

	return notification.targetLabel
		? `${actionLabel} · ${notification.targetLabel}`
		: actionLabel;
};
