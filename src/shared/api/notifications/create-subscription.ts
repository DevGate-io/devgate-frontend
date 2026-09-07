import type {
	NotificationChannel,
	NotificationSubscriptionType,
} from '@/entities/notification';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type CreateSubscriptionDtoType = {
	channel: NotificationChannel;
	actionTypes: string[];
	webhookUrl?: string;
	webhookSecret?: string;
	telegramChatId?: string;
};

export const createSubscription = async (
	dto: CreateSubscriptionDtoType,
): Promise<NotificationSubscriptionType> => {
	const response = await apiClient.post<NotificationSubscriptionType>(
		API_URLS.subscriptions,
		dto,
	);
	return response.data;
};
