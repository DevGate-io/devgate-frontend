export const HEADER_LABELS = {
	actions: 'Действия пользователя',
	settings: 'Настройки',
	search: {
		label: 'Глобальный поиск',
		placeholder: 'Поиск сервисов, шаблонов, команд…',
		hotkey: {
			mac: { label: '⌘ K', ariaKeyShortcuts: 'Meta+K' },
			other: { label: 'Ctrl K', ariaKeyShortcuts: 'Control+K' },
		},
	},
	sidebar: {
		expand: 'Развернуть боковую панель',
		collapse: 'Свернуть боковую панель',
		open: 'Открыть меню',
		close: 'Закрыть меню',
	},
	activityPanel: {
		expand: 'Показать панель активности',
		collapse: 'Скрыть панель активности',
		open: 'Открыть панель активности',
		close: 'Закрыть панель активности',
		withUnread: (label: string, count: number) =>
			count > 0 ? `${label}. Непрочитанных уведомлений: ${count}` : label,
	},
	theme: {
		light: 'Светлая тема',
		dark: 'Тёмная тема',
	},
} as const;
