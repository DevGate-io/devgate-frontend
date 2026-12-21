import { ActionIcon, VisuallyHidden } from '@mantine/core';
import { CheckIcon } from '@phosphor-icons/react';
import Link from 'next/link';
import type { FC } from 'react';
import type { NotificationType } from '@/entities/notification';
import {
	ACTIVITY_PANEL_LABELS,
	NOTIFICATION_ICON_SIZE,
} from '@/widgets/activity-panel/constants';
import { getToneStyle } from '@/widgets/activity-panel/lib/get-tone-style';
import { NOTIFICATION_LABELS } from '@/widgets/activity-panel/notification-constants';
import { useNotificationItem } from './hooks/use-notification-item';
import css from './index.module.css';

type NotificationItemProps = {
	notification: NotificationType;
};

export const NotificationItem: FC<NotificationItemProps> = ({
	notification,
}) => {
	const {
		tone,
		icon: AppearanceIcon,
		isUnread,
		isMarkingRead,
		href,
		text,
		createdAtLabel,
		handleMarkRead,
		handleOpen,
	} = useNotificationItem(notification);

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
				<p className={css.text}>
					{href ? (
						<Link href={href} className={css.link} onNavigate={handleOpen}>
							{text}
						</Link>
					) : (
						text
					)}
				</p>
				<time className={css.time} dateTime={notification.createdAt}>
					{createdAtLabel}
				</time>
			</div>
			{isUnread && (
				<ActionIcon
					type='button'
					variant='subtle'
					color='lavender'
					size='lg'
					aria-label={NOTIFICATION_LABELS.markRead}
					title={NOTIFICATION_LABELS.markRead}
					loading={isMarkingRead}
					onClick={handleMarkRead}
				>
					<CheckIcon size={NOTIFICATION_ICON_SIZE} aria-hidden />
				</ActionIcon>
			)}
		</article>
	);
};
