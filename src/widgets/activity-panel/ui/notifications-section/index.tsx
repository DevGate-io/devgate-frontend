import { VisuallyHidden } from '@mantine/core';
import { useNotificationsFeed } from '@/features/notifications-feed/hooks/use-notifications-feed';
import { useUnreadNotificationsCount } from '@/features/notifications-feed/hooks/use-unread-notifications-count';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { EmptyState } from '@/shared/ui/empty-state';
import { ACTIVITY_PANEL_LABELS } from '@/widgets/activity-panel/constants';
import { NotificationItem } from '@/widgets/activity-panel/ui/notification-item';
import { PanelSection } from '@/widgets/activity-panel/ui/panel-section';
import css from './index.module.css';

export const NotificationsSection = () => {
	const notificationsQuery = useNotificationsFeed();
	const unreadCount = useUnreadNotificationsCount();

	return (
		<PanelSection
			title={ACTIVITY_PANEL_LABELS.notifications}
			addon={
				unreadCount > 0 && (
					<span className={css.badge}>
						<VisuallyHidden>{ACTIVITY_PANEL_LABELS.unreadCount}</VisuallyHidden>
						{unreadCount}
					</span>
				)
			}
		>
			<ContentBuilder
				data={notificationsQuery.data}
				isLoading={notificationsQuery.isLoading}
				empty={
					<EmptyState
						variant='inline'
						title={ACTIVITY_PANEL_LABELS.notificationsEmpty}
					/>
				}
			>
				{(notifications) => (
					<ul className={css.list}>
						{notifications.map((notification) => (
							<li key={notification.id}>
								<NotificationItem notification={notification} />
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</PanelSection>
	);
};
