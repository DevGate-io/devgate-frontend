import type { AuditAction } from '@/entities/audit-event';
import { AUDIT_ACTION_LABEL } from '@/entities/audit-event/labels';
import type { NotificationType } from '@/entities/notification';

export const formatNotificationText = (
	notification: NotificationType,
): string => {
	const actionLabel =
		AUDIT_ACTION_LABEL[notification.action as AuditAction] ??
		notification.action;

	return notification.targetLabel
		? `${actionLabel} · ${notification.targetLabel}`
		: actionLabel;
};
