export const README_RUN_NOTIFICATION_LABELS: ReadonlyMap<string, string> =
	new Map([
		['readme.run.succeeded', 'README сгенерирован'],
		['readme.run.failed', 'Ошибка генерации README'],
		['readme.run.skipped', 'Генерация README пропущена'],
		['readme.run.cancelled', 'Генерация README отменена'],
	]);

export const NOTIFICATION_LABELS = {
	markRead: 'Отметить как прочитанное',
	pagination: 'Страницы уведомлений',
} as const;
