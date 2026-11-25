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
	ActivityItemType,
	ContactItemType,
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
	contacts: 'Команда',
	online: 'В сети',
	offline: 'Не в сети',
} as const;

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

// TODO(mock-data): no per-user audit feed endpoint yet — replace ACTIVITIES with real audit events
export const ACTIVITIES: ActivityItemType[] = [
	{
		id: 'activity-orders-worker',
		text: 'Вы зарегистрировали сервис orders-worker',
		occurredAt: '2026-05-03T10:42:00+03:00',
		occurredAtLabel: 'сегодня, 10:42',
		tone: 'lavender',
	},
	{
		id: 'activity-template-nodejs',
		text: 'Шаблон nodejs-service использован 3 раза',
		occurredAt: '2026-05-02T18:00:00+03:00',
		occurredAtLabel: 'вчера',
		tone: 'sky',
	},
	{
		id: 'activity-platform-owners',
		text: 'Команда Platform добавила 2 новых владельцев',
		occurredAt: '2026-05-01T12:00:00+03:00',
		occurredAtLabel: '2 дня назад',
		tone: 'mint',
	},
];

// TODO(mock-data): no org members/presence API yet — replace CONTACTS (incl. isOnline) with real team members
export const CONTACTS: ContactItemType[] = [
	{
		id: 'contact-anna-ivanova',
		name: 'Анна Иванова',
		role: 'Platform Lead',
		initials: 'АИ',
		tone: 'lavender',
		isOnline: true,
	},
	{
		id: 'contact-denis-kravtsov',
		name: 'Денис Кравцов',
		role: 'SRE',
		initials: 'ДК',
		tone: 'sky',
		isOnline: true,
	},
	{
		id: 'contact-olga-petrova',
		name: 'Ольга Петрова',
		role: 'QA Lead',
		initials: 'ОП',
		tone: 'mint',
		isOnline: true,
	},
	{
		id: 'contact-mikhail-orlov',
		name: 'Михаил Орлов',
		role: 'Tech Lead',
		initials: 'МО',
		tone: 'peach',
		isOnline: false,
	},
];
