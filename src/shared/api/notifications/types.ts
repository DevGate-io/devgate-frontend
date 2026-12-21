import type {
	NotificationChannel,
	NotificationType,
} from '@/entities/notification';

export type CreateSubscriptionDtoType = {
	channel: NotificationChannel;
	actionTypes: string[];
	webhookUrl?: string;
	webhookSecret?: string;
	telegramChatId?: string;
};

export type NotificationsFiltersType = {
	unreadOnly?: boolean;
};

export type NotificationsPageType = {
	content: NotificationType[];
};

export type UpdateSubscriptionDtoType = Partial<CreateSubscriptionDtoType> & {
	enabled?: boolean;
};
