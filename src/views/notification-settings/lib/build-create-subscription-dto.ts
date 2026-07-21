import { NotificationChannel } from '@/entities/notification';
import type { CreateSubscriptionDtoType } from '@/shared/api/notifications/create-subscription';
import type { SubscriptionFormStateType } from '@/views/notification-settings/types';

const trimOrUndefined = (value: string): string | undefined => {
	const trimmed = value.trim();
	return trimmed.length > 0 ? trimmed : undefined;
};

export const buildCreateSubscriptionDto = (
	state: SubscriptionFormStateType,
): CreateSubscriptionDtoType => {
	return {
		channel: state.channel,
		actionTypes: state.actionTypes,
		webhookUrl:
			state.channel === NotificationChannel.WEBHOOK
				? trimOrUndefined(state.webhookUrl)
				: undefined,
		webhookSecret:
			state.channel === NotificationChannel.WEBHOOK
				? trimOrUndefined(state.webhookSecret)
				: undefined,
		telegramChatId:
			state.channel === NotificationChannel.TELEGRAM
				? trimOrUndefined(state.telegramChatId)
				: undefined,
	};
};
