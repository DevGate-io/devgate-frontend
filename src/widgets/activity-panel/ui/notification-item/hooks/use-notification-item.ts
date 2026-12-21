'use client';

import type { NotificationType } from '@/entities/notification';
import { useMarkNotificationRead } from '@/features/notifications-feed/hooks/use-mark-notification-read';
import { pageConfig } from '@/shared/config/page.config';
import { formatRelativeTime } from '@/shared/lib/format-relative-time';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { formatNotificationText } from '@/widgets/activity-panel/lib/format-notification-text';
import { getNotificationAppearance } from '@/widgets/activity-panel/lib/get-notification-appearance';
import { README_RUN_NOTIFICATION_LABELS } from '@/widgets/activity-panel/notification-constants';

export const useNotificationItem = (notification: NotificationType) => {
	const { markRead, isMarkingRead } = useMarkNotificationRead();
	const closeMobile = useSidebarStore((state) => state.closeMobile);
	const href =
		notification.targetType === 'service' &&
		notification.targetId &&
		README_RUN_NOTIFICATION_LABELS.has(notification.action)
			? pageConfig.catalog.serviceDocs(notification.targetId, notification.id)
			: null;

	const isUnread = !notification.readAt;
	const handleMarkRead = () => markRead(notification.id);
	const handleOpen = () => {
		closeMobile();
		if (isUnread && !isMarkingRead) {
			handleMarkRead();
		}
	};

	return {
		...getNotificationAppearance(notification.action),
		isUnread,
		isMarkingRead,
		href,
		text: formatNotificationText(notification),
		createdAtLabel: formatRelativeTime(notification.createdAt),
		handleMarkRead,
		handleOpen,
	};
};
