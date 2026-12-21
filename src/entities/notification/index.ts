export enum NotificationChannel {
	IN_APP = 'IN_APP',
	WEBHOOK = 'WEBHOOK',
	TELEGRAM = 'TELEGRAM',
	EMAIL = 'EMAIL',
	SLACK = 'SLACK',
	MS_TEAMS = 'MS_TEAMS',
}

export type NotificationType = {
	id: string;
	channel: NotificationChannel;
	// Raw string, not `AuditAction` — the backend consumer intentionally treats
	// action as an untyped string so new event types never require a fix here.
	action: string;
	targetType?: string | null;
	targetId?: string | null;
	targetLabel?: string | null;
	delivered: boolean;
	readAt?: string | null;
	createdAt: string;
};

export type NotificationSubscriptionType = {
	id: string;
	channel: NotificationChannel;
	enabled: boolean;
	actionTypes: string[];
	webhookUrl?: string;
	webhookSecret?: string;
	telegramChatId?: string;
	createdAt: string;
};
