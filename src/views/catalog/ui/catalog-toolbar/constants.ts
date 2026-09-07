import { ServiceHealth } from '@/entities/service';

export const TOOLBAR_LABELS = {
	search: {
		label: 'Поиск по сервисам',
		placeholder: 'Имя, описание сервиса…',
	},
	health: {
		label: 'Состояние',
		placeholder: 'Любое',
	},
	tags: {
		label: 'Теги',
		placeholder: 'Все',
	},
} as const;

export const SEARCH_DEBOUNCE_MS = 250;

export const HEALTH_FILTER_OPTIONS: Array<{ value: string; label: string }> = [
	{ value: ServiceHealth.HEALTHY, label: 'Healthy' },
	{ value: ServiceHealth.DEGRADED, label: 'Degraded' },
	{ value: ServiceHealth.DOWN, label: 'Down' },
	{ value: ServiceHealth.UNKNOWN, label: 'Unknown' },
];

export const SEARCH_PARAM_KEYS = {
	search: 'q',
	health: 'health',
	tags: 'tags',
} as const;
