import {
	BellIcon,
	MinusCircleIcon,
	PencilSimpleIcon,
	PlugsConnectedIcon,
	PlusCircleIcon,
	RocketLaunchIcon,
	StackIcon,
	TrashIcon,
	XCircleIcon,
} from '@phosphor-icons/react';
import type {
	NotificationAppearanceRuleType,
	NotificationAppearanceType,
} from '@/widgets/activity-panel/types';

export const ACTIVITY_PANEL_LABELS = {
	root: 'Активность платформы',
	notifications: 'Уведомления',
	notificationsEmpty: 'Уведомлений пока нет.',
	unreadCount: 'Непрочитанных: ',
	unread: 'Непрочитанное',
	activities: 'Активность',
	activitiesEmpty: 'У вас пока нет событий.',
	activitiesError: 'Не удалось загрузить активность',
	contacts: 'Команда',
	contactsEmpty: 'В ваших командах пока нет коллег.',
	contactsError: 'Не удалось загрузить команду',
} as const;

export const RECENT_ACTIVITY_LIMIT = 5;

export const NOTIFICATION_ICON_SIZE = 18;

// Order matters: the first matching rule wins, so failures and removals
// take precedence over the domain-specific rules below them.
export const NOTIFICATION_APPEARANCE_RULES: NotificationAppearanceRuleType[] = [
	{ keywords: ['fail', 'error'], tone: 'danger', icon: XCircleIcon },
	{ keywords: ['delete'], tone: 'peach', icon: TrashIcon },
	{ keywords: ['remove', 'disconnect'], tone: 'peach', icon: MinusCircleIcon },
	{ keywords: ['deploy', 'release'], tone: 'mint', icon: RocketLaunchIcon },
	{ keywords: ['template'], tone: 'sky', icon: StackIcon },
	{ keywords: ['connect'], tone: 'mint', icon: PlugsConnectedIcon },
	{
		keywords: ['create', 'register', 'add'],
		tone: 'lavender',
		icon: PlusCircleIcon,
	},
	{ keywords: ['update', 'change'], tone: 'sky', icon: PencilSimpleIcon },
];

export const DEFAULT_NOTIFICATION_APPEARANCE: NotificationAppearanceType = {
	tone: 'lavender',
	icon: BellIcon,
};
