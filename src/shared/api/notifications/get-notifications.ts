'use server';

import type { NotificationType } from '@/entities/notification';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type NotificationsFiltersType = {
	unreadOnly?: boolean;
};

// Backend returns a Spring `Page<NotificationResponse>` (`{content, pageable, ...}`),
// not a bare array — only `content` is used here since the UI doesn't paginate yet.
type NotificationsPageType = {
	content: NotificationType[];
};

export const getNotifications = async (
	filters: NotificationsFiltersType = {},
): Promise<NotificationType[]> => {
	try {
		const response = await apiClient.get<NotificationsPageType>(
			`${API_URLS.notifications}/me`,
			{ params: filters },
		);

		return response.data.content;
	} catch (error) {
		console.error(error);
		return [];
	}
};
