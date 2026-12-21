'use client';

import { useQuery } from 'react-query';
import { NOTIFICATION_QUERY_KEYS } from '@/shared/api/notifications/query-keys';
import { notificationsRepository } from '@/shared/api/notifications/repository';

export const useNotificationsFeed = () => {
	return useQuery(NOTIFICATION_QUERY_KEYS.LIST, () =>
		notificationsRepository.list({ unreadOnly: false }),
	);
};
