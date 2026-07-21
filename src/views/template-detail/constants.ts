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
	deleteConfirmMessage:
		'Вы уверены, что хотите удалить шаблон «{name}»? Это действие нельзя отменить.',
	deleteSuccessTitle: 'Шаблон удалён',
	deleteSuccessMessage: 'Шаблон удалён из каталога.',
	deleteErrorTitle: 'Не удалось удалить шаблон',
	deleteError: 'Попробуйте ещё раз.',
	cancel: 'Отмена',
	confirmDelete: 'Удалить',
} as const;

export const PARAMETER_KIND_LABEL: Record<string, string> = {
	string: 'string',
	enum: 'enum',
	boolean: 'boolean',
};
