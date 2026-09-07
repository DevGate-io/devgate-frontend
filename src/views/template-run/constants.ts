export const TEMPLATE_RUN_LABELS = {
	title: 'Применение шаблона',
	descriptionPrefix:
		'Новый репозиторий будет сгенерирован из template-репозитория шаблона',
	repoTitle: 'Новый репозиторий',
	newRepoName: {
		label: 'Имя нового репозитория',
		placeholder: 'payments-service',
		requiredError: 'Укажите имя репозитория',
	},
	private: {
		label: 'Приватный репозиторий',
	},
	repoDescription: {
		label: 'Описание репозитория',
		placeholder: 'Необязательное описание',
	},
	ownershipTitle: 'Привязка в DevGate',
	ownerTeam: {
		label: 'Команда-владелец',
		placeholder: 'Выберите команду',
		requiredError: 'Укажите команду-владельца',
	},
	project: {
		label: 'Проект',
		placeholder: 'Выберите проект',
		requiredError: 'Укажите проект',
	},
	cancel: 'Назад к шаблону',
	submit: 'Создать сервис',
	successTitle: 'Сервис создан',
	successMessageSuffix: 'добавлен в каталог по шаблону',
	errorTitle: 'Не удалось создать сервис',
	errorMessage: 'Проверьте поля и попробуйте ещё раз.',
} as const;

export const SERVICE_NAME_PARAMETER_KEYS = [
	'serviceName',
	'projectName',
	'toolName',
] as const;
