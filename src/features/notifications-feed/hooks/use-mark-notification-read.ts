'use client';

import { notifications } from '@mantine/notifications';
import { useMutation, useQueryClient } from 'react-query';
import { NOTIFICATIONS_FEED_LABELS } from '@/features/notifications-feed/constants';
import { NOTIFICATION_QUERY_KEYS } from '@/shared/api/notifications/query-keys';
import { notificationsRepository } from '@/shared/api/notifications/repository';
import type { NotificationsPageType } from '@/shared/api/notifications/types';
import { useCurrentUser } from '@/shared/config/app-providers/auth-provider';

export const useMarkNotificationRead = () => {
	const { user } = useCurrentUser();
	const queryClient = useQueryClient();
	const mutation = useMutation(notificationsRepository.markRead, {
		onSuccess: async (updated) => {
			const listKey = [NOTIFICATION_QUERY_KEYS.LIST, user?.id];
			const unreadCountKey = [NOTIFICATION_QUERY_KEYS.UNREAD_COUNT, user?.id];

			await Promise.all([
				queryClient.cancelQueries(listKey),
				queryClient.cancelQueries(unreadCountKey),
			]);
			const pages = queryClient.getQueriesData<
				NotificationsPageType | undefined
			>(listKey);
			for (const [key, page] of pages) {
				if (page) {
					queryClient.setQueryData(key, {
						...page,
						content: page.content.map((item) =>
							item.id === updated.id ? updated : item,
						),
					});
				}
			}

			await Promise.all([
				queryClient.invalidateQueries(listKey),
				queryClient.invalidateQueries(unreadCountKey),
			]);
		},
		onError: () => {
			notifications.show({
				color: 'danger',
				message: NOTIFICATIONS_FEED_LABELS.markReadError,
			});
		},
	});

	return { markRead: mutation.mutate, isMarkingRead: mutation.isLoading };
};
