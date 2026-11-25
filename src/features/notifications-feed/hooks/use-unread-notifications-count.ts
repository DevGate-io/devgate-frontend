'use client';

import { useNotificationsFeed } from '@/features/notifications-feed/hooks/use-notifications-feed';

export const useUnreadNotificationsCount = (): number => {
	const { data } = useNotificationsFeed();

	return data?.filter((notification) => !notification.readAt).length ?? 0;
};
