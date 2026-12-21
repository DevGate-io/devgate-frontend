'use client';

import { useQuery } from 'react-query';
import { NOTIFICATIONS_REFETCH_INTERVAL_MS } from '@/features/notifications-feed/constants';
import { NOTIFICATION_QUERY_KEYS } from '@/shared/api/notifications/query-keys';
import { notificationsRepository } from '@/shared/api/notifications/repository';
import { useCurrentUser } from '@/shared/config/app-providers/auth-provider';

export const useUnreadNotificationsCount = (): number => {
	const { user } = useCurrentUser();
	const { data } = useQuery(
		[NOTIFICATION_QUERY_KEYS.UNREAD_COUNT, user?.id],
		async () =>
			(await notificationsRepository.list({ unreadOnly: true, size: 1 }))
				.totalElements,
		{
			enabled: !!user,
			refetchInterval: NOTIFICATIONS_REFETCH_INTERVAL_MS,
			refetchOnWindowFocus: true,
		},
	);

	return user ? (data ?? 0) : 0;
};
