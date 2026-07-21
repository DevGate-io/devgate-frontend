'use client';

import { useQuery } from 'react-query';
import { getNotifications } from '@/shared/api/notifications/get-notifications';
import { NOTIFICATION_QUERY_KEYS } from '@/shared/api/notifications/query-keys';

export const useNotificationsFeed = () => {
	return useQuery(NOTIFICATION_QUERY_KEYS.LIST, () =>
		getNotifications({ unreadOnly: false }),
	);
};
