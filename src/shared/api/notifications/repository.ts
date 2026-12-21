import type {
	NotificationSubscriptionType,
	NotificationType,
} from '@/entities/notification';
import { apiClient } from '@/shared/api/client';
import type {
	CreateSubscriptionDtoType,
	NotificationsFiltersType,
	NotificationsPageType,
	UpdateSubscriptionDtoType,
} from '@/shared/api/notifications/types';
import { API_URLS } from '@/shared/config/api-urls';

export const notificationsRepository = {
	async list(
		filters: NotificationsFiltersType = {},
	): Promise<NotificationType[]> {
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
	},

	async createSubscription(
		dto: CreateSubscriptionDtoType,
	): Promise<NotificationSubscriptionType> {
		const response = await apiClient.post<NotificationSubscriptionType>(
			API_URLS.subscriptions,
			dto,
		);
		return response.data;
	},

	async deleteSubscription(id: string): Promise<void> {
		await apiClient.delete(`${API_URLS.subscriptions}/${id}`);
	},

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

	async markRead(id: string): Promise<NotificationType> {
		const response = await apiClient.patch<NotificationType>(
			`${API_URLS.notifications}/${id}/read`,
		);

		return response.data;
	},

	async updateSubscription(
		id: string,
		dto: UpdateSubscriptionDtoType,
	): Promise<NotificationSubscriptionType> {
		const response = await apiClient.patch<NotificationSubscriptionType>(
			`${API_URLS.subscriptions}/${id}`,
			dto,
		);
		return response.data;
	},
};
