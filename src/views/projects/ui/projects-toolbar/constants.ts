export const PROJECTS_TOOLBAR_LABELS = {
	search: {
		label: 'Поиск',
		placeholder: 'Имя, slug или описание',
	},
	team: {
		label: 'Команда',
		placeholder: 'Все команды',
	},
} as const;

export const PROJECTS_SEARCH_PARAM_KEYS = {
	search: 'q',
	team: 'team',
} as const;

export const PROJECTS_SEARCH_DEBOUNCE_MS = 250;
