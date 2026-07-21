import type { NotificationChannel } from '@/entities/notification';

export type SubscriptionFormStateType = {
	channel: NotificationChannel;
	actionTypes: string[];
	webhookUrl: string;
	webhookSecret: string;
	telegramChatId: string;
};
