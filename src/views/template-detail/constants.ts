export const TEMPLATE_DETAIL_LABELS = {
	parametersTitle: 'Параметры шаблона',
	parametersEmpty:
		'У шаблона нет параметров — он создаст репозиторий с дефолтами.',
	parameterName: 'Имя',
	parameterKind: 'Тип',
	parameterRequired: 'Обяз.',
	parameterDefault: 'Дефолт',
	parameterDescription: 'Описание',
	createdAt: 'Создан',
	useTemplate: 'Использовать шаблон',
	tagsTitle: 'Теги',
	requiredYes: 'да',
	requiredNo: 'нет',
	noDefault: '—',

	editTemplate: 'Редактировать',
	deleteTemplate: 'Удалить шаблон',
	deleteConfirmTitle: 'Удаление шаблона',
	deleteConfirmMessage: 'Удалить шаблон «{name}» из DevGate?',
	deleteRepositoryLabel: 'Также удалить репозиторий «{repository}» из GitHub',
	deleteRepositoryDescription:
		'GitHub удалит репозиторий вместе с его содержимым.',
	deleteSuccessTitle: 'Шаблон удалён',
	deleteSuccessMessage: 'Шаблон удалён из каталога.',
	deleteRepositorySuccessMessage:
		'Шаблон удалён из DevGate, репозиторий удалён из GitHub.',
	deleteErrorTitle: 'Не удалось удалить шаблон',
	deleteError: 'Попробуйте ещё раз.',
	cancel: 'Отмена',
	confirmDelete: 'Удалить из DevGate',
	confirmDeleteWithRepository: 'Удалить из DevGate и GitHub',
} as const;

export const PARAMETER_KIND_LABEL: Record<string, string> = {
	string: 'string',
	enum: 'enum',
	boolean: 'boolean',
};
