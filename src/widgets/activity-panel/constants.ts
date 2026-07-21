import type {
	ActivityItemType,
	ContactItemType,
} from '@/widgets/activity-panel/types';

export const ACTIVITY_PANEL_LABELS = {
	root: 'Активность платформы',
	notifications: 'Уведомления',
	notificationsEmpty: 'Уведомлений пока нет.',
	activities: 'Активность',
	contacts: 'Команда',
} as const;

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

export const CONTACTS: ContactItemType[] = [
	{
		id: 'contact-anna-ivanova',
		name: 'Анна Иванова',
		role: 'Platform Lead',
		initials: 'АИ',
		tone: 'lavender',
	},
	{
		id: 'contact-denis-kravtsov',
		name: 'Денис Кравцов',
		role: 'SRE',
		initials: 'ДК',
		tone: 'sky',
	},
	{
		id: 'contact-olga-petrova',
		name: 'Ольга Петрова',
		role: 'QA Lead',
		initials: 'ОП',
		tone: 'mint',
	},
	{
		id: 'contact-mikhail-orlov',
		name: 'Михаил Орлов',
		role: 'Tech Lead',
		initials: 'МО',
		tone: 'peach',
	},
];
