export const TEMPLATE_FORM_LABELS = {
	title: 'Создание шаблона',
	description:
		'Зарегистрируйте GitHub-репозиторий, помеченный как template, чтобы им можно было пользоваться в Scaffolder.',

	name: {
		label: 'Название шаблона',
		placeholder: 'Node.js Service',
	},
	slug: {
		label: 'Слаг',
		placeholder: 'nodejs-service',
		description: 'Только латинские буквы в нижнем регистре, цифры и дефис.',
	},
	descriptionField: {
		label: 'Описание',
		placeholder: 'Что генерирует шаблон',
	},
	tags: {
		label: 'Теги',
		placeholder: 'typescript, docker, api',
	},

	integration: {
		label: 'SCM-интеграция',
		placeholder: 'Выберите интеграцию',
		requiredError: 'Выберите интеграцию',
	},

	repo: {
		label: 'Template-репозиторий',
		description:
			'Только репозитории, помеченные на GitHub как template, можно использовать для генерации.',
		requiredError: 'Выберите репозиторий-шаблон',
		pickerHint: 'Сначала выберите SCM-интеграцию — покажем её репозитории.',
		pickerEmptyTitle: 'Репозиториев не найдено',
		pickerEmptyDescription:
			'На этом GitHub-аккаунте нет доступных репозиториев.',
		templateBadge: 'Template',
		notTemplateBadge: 'Не template',
	},

	cancel: 'Отмена',
	submit: 'Создать шаблон',
	successTitle: 'Шаблон создан',
	successMessage: 'Шаблон добавлен в Scaffolder.',
	errorTitle: 'Не удалось создать шаблон',
	errorMessage: 'Проверьте поля и попробуйте ещё раз.',

	editTitle: 'Редактирование шаблона',
	editDescription:
		'Обновите информацию о шаблоне. Изменения сохранятся после нажатия «Сохранить».',
	editSubmit: 'Сохранить',
	editSuccessTitle: 'Шаблон обновлён',
	editSuccessMessage: 'Изменения сохранены.',
	editErrorTitle: 'Не удалось сохранить',
} as const;
