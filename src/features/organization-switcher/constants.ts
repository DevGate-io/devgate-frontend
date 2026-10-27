export const ORGANIZATION_SWITCHER_LABELS = {
	// Accessible name keeps the visible organization name (label-in-name).
	trigger: (name: string) => `Выбор организации: ${name}`,
	placeholder: 'Организация',
	listTitle: 'Организации',
	empty: 'Организаций пока нет',
	loadError: 'Не удалось загрузить организации',
	manage: 'Управление организацией',
	create: 'Создать организацию',
} as const;
