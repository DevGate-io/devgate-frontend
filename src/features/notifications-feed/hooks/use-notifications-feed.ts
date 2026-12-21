'use client';

import { useState } from 'react';
import { useQuery } from 'react-query';
import {
	NOTIFICATIONS_PAGE_SIZE,
	NOTIFICATIONS_REFETCH_INTERVAL_MS,
} from '@/features/notifications-feed/constants';
import { NOTIFICATION_QUERY_KEYS } from '@/shared/api/notifications/query-keys';
import { notificationsRepository } from '@/shared/api/notifications/repository';
import { useCurrentUser } from '@/shared/config/app-providers/auth-provider';

export const useNotificationsFeed = () => {
	const { user, isLoading: isSessionLoading } = useCurrentUser();
	const [page, setPage] = useState(1);
	const query = useQuery(
		[NOTIFICATION_QUERY_KEYS.LIST, user?.id, page],
		() =>
			notificationsRepository.list({
				page: page - 1,
				size: NOTIFICATIONS_PAGE_SIZE,
			}),
		{
			enabled: !!user,
			refetchInterval: NOTIFICATIONS_REFETCH_INTERVAL_MS,
			refetchOnWindowFocus: true,
		},
	);

	return {
		data: user ? query.data?.content : undefined,
		isLoading: isSessionLoading || query.isLoading,
		isError: query.isError && !query.data,
		retry: () => void query.refetch(),
		page,
		totalPages: query.data?.totalPages ?? 0,
		changePage: setPage,
	};
};
