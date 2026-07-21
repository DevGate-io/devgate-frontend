import { NotificationChannel } from '@/entities/notification';
import type { SubscriptionFormStateType } from '@/views/notification-settings/types';

export const SUBSCRIPTION_FORM_DEFAULT_STATE: SubscriptionFormStateType = {
	channel: NotificationChannel.IN_APP,
	actionTypes: [],
	webhookUrl: '',
	webhookSecret: '',
	telegramChatId: '',
};

export const SUBSCRIPTION_FORM_VALIDATORS = {
	channel: {
		check: (value: NotificationChannel) => (value ? null : 'Выберите канал'),
	},
	webhookUrl: {
		check: (value: string, values: SubscriptionFormStateType) =>
			values.channel === NotificationChannel.WEBHOOK &&
			value.trim().length === 0
				? 'Укажите URL для webhook-канала'
				: null,
	},
	telegramChatId: {
		check: (value: string, values: SubscriptionFormStateType) =>
			values.channel === NotificationChannel.TELEGRAM &&
			value.trim().length === 0
				? 'Укажите chat id для Telegram-канала'
				: null,
	},
};
