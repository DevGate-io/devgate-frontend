import { NotificationChannel } from '@/entities/notification';

export const NOTIFICATION_SETTINGS_LABELS = {
	title: 'Уведомления',
	description:
		'Настройте, о каких событиях платформы вам сообщать и через какой канал.',

	listTitle: 'Мои подписки',
	emptyTitle: 'Подписок пока нет',
	emptyDescription:
		'Добавьте подписку ниже, чтобы начать получать уведомления.',

	formTitle: 'Новая подписка',
	channel: {
		label: 'Канал',
		placeholder: 'Выберите канал',
		comingSoon: 'скоро',
		comingSoonDescription:
			'Email, Slack и MS Teams заявлены в модели, но доставка по ним пока не реализована.',
	},
	actionTypes: {
		label: 'Типы событий',
		placeholder: 'Все события (по умолчанию)',
	},
	webhook: {
		urlLabel: 'Webhook URL',
		urlPlaceholder: 'https://example.com/hooks/devgate',
		secretLabel: 'Секрет (опционально)',
		secretPlaceholder: 'Общий секрет для подписи запроса',
	},
	telegram: {
		chatIdLabel: 'Telegram chat id',
		chatIdPlaceholder: '123456789',
		chatIdDescription:
			'Напишите боту @userinfobot в Telegram, чтобы узнать свой chat id.',
	},

	submit: 'Добавить подписку',
	successTitle: 'Подписка создана',
	successMessage: 'Вы будете получать уведомления по выбранным событиям.',
	errorTitle: 'Не удалось выполнить действие',
	errorMessage: 'Проверьте поля и попробуйте ещё раз.',

	allEventsLabel: 'Все события',
	enabledSwitchLabel: 'Активна',

	deleteTitle: 'Удалить подписку?',
	deleteConfirm: 'Удалить подписку на канал',
	deleteConfirmDetail: 'Вы перестанете получать уведомления по этой подписке.',
	cancel: 'Отмена',
	delete: 'Удалить',
	deleteSuccessTitle: 'Подписка удалена',
	deleteSuccessMessage: 'Уведомления по этой подписке больше не приходят.',
} as const;

export const CHANNEL_LABEL: Record<NotificationChannel, string> = {
	[NotificationChannel.IN_APP]: 'В приложении',
	[NotificationChannel.WEBHOOK]: 'Webhook',
	[NotificationChannel.TELEGRAM]: 'Telegram',
	[NotificationChannel.EMAIL]: 'Email',
	[NotificationChannel.SLACK]: 'Slack',
	[NotificationChannel.MS_TEAMS]: 'MS Teams',
};

const COMING_SOON_CHANNELS: NotificationChannel[] = [
	NotificationChannel.EMAIL,
	NotificationChannel.SLACK,
	NotificationChannel.MS_TEAMS,
];

export const CHANNEL_OPTIONS: Array<{
	value: NotificationChannel;
	label: string;
	disabled: boolean;
}> = Object.values(NotificationChannel).map((value) => ({
	value,
	label: CHANNEL_LABEL[value],
	disabled: COMING_SOON_CHANNELS.includes(value),
}));
