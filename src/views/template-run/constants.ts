export const TEMPLATE_RUN_LABELS = {
	title: 'Применение шаблона',
	descriptionPrefix:
		'Новый репозиторий будет сгенерирован из template-репозитория шаблона',
	repoTitle: 'Новый репозиторий',
	newRepoNameLabel: 'Имя нового репозитория',
	newRepoNamePlaceholder: 'payments-service',
	newRepoNameRequiredError: 'Укажите имя репозитория',
	privateLabel: 'Приватный репозиторий',
	repoDescriptionLabel: 'Описание репозитория',
	repoDescriptionPlaceholder: 'Необязательное описание',
	ownershipTitle: 'Привязка в DevGate',
	ownerTeamLabel: 'Команда-владелец',
	ownerTeamPlaceholder: 'Выберите команду',
	ownerTeamRequiredError: 'Укажите команду-владельца',
	projectLabel: 'Проект',
	projectPlaceholder: 'Выберите проект',
	projectRequiredError: 'Укажите проект',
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
