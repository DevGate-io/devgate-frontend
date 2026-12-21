import type { NotificationSubscriptionType } from '@/entities/notification';
import { apiClient } from '@/shared/api/client.server';
import { API_URLS } from '@/shared/config/api-urls';

export const notificationsServerRepository = {
	async getSubscriptions(): Promise<NotificationSubscriptionType[]> {
		try {
			const response = await apiClient.get<NotificationSubscriptionType[]>(
				`${API_URLS.subscriptions}/me`,
			);

			return response.data;
		} catch (error) {
			console.error(error);
			return [];
		}
	},
};
