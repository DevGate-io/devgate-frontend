export const SUMMARY_CREATE_LABELS = {
	title: 'Создание саммари',
	description:
		'Сгенерируйте отчёт о состоянии платформы, команды, проекта или сервиса за период.',
	submit: 'Создать саммари',
	successTitle: 'Саммари создано',
	successMessage: 'Отчёт сгенерирован и будет открыт.',
	errorTitle: 'Не удалось создать саммари',
	errorMessage: 'Попробуйте ещё раз.',
	targetType: {
		label: 'Тип объекта',
		placeholder: 'Выберите тип объекта',
		description: 'Для платформы отчёт собирается по всем сервисам каталога.',
	},
	target: {
		label: 'Объект',
		placeholder: 'Выберите объект',
	},
	periodStart: {
		label: 'Начало периода',
		placeholder: 'По умолчанию — сутки назад',
	},
	periodEnd: {
		label: 'Конец периода',
		placeholder: 'По умолчанию — сейчас',
	},
} as const;
