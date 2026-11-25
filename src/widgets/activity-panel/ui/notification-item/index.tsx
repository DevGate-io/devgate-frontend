import { VisuallyHidden } from '@mantine/core';
import type { FC } from 'react';
import type { NotificationType } from '@/entities/notification';
import { formatRelativeTime } from '@/shared/lib/format-relative-time';
import {
	ACTIVITY_PANEL_LABELS,
	NOTIFICATION_ICON_SIZE,
} from '@/widgets/activity-panel/constants';
import { formatNotificationText } from '@/widgets/activity-panel/lib/format-notification-text';
import { getNotificationAppearance } from '@/widgets/activity-panel/lib/get-notification-appearance';
import { getToneStyle } from '@/widgets/activity-panel/lib/get-tone-style';
import css from './index.module.css';

type NotificationItemProps = {
	notification: NotificationType;
};

export const NotificationItem: FC<NotificationItemProps> = ({
	notification,
}) => {
	const { tone, icon: AppearanceIcon } = getNotificationAppearance(
		notification.action,
	);
	const isUnread = !notification.readAt;
	const text = formatNotificationText(notification);
	const createdAtLabel = formatRelativeTime(notification.createdAt);

	return (
		<article
			className={css.root}
			data-unread={isUnread}
			style={getToneStyle(tone)}
		>
			<span className={css.chip} aria-hidden='true'>
				<AppearanceIcon size={NOTIFICATION_ICON_SIZE} weight='light' />
			</span>
			<div className={css.body}>
				{isUnread && (
					<VisuallyHidden>{ACTIVITY_PANEL_LABELS.unread}</VisuallyHidden>
				)}
				<p className={css.text}>{text}</p>
				<time className={css.time} dateTime={notification.createdAt}>
					{createdAtLabel}
				</time>
			</div>
			{isUnread && <span className={css.unreadDot} aria-hidden='true' />}
		</article>
	);
};
