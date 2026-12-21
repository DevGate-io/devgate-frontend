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
	page?: number;
	size?: number;
};

export type NotificationsPageType = {
	content: NotificationType[];
	totalElements: number;
	totalPages: number;
};

export type UpdateSubscriptionDtoType = Partial<CreateSubscriptionDtoType> & {
	enabled?: boolean;
};
