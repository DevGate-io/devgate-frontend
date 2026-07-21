export const TEMPLATE_FORM_LABELS = {
	title: 'Создание шаблона',
	description:
		'Зарегистрируйте GitHub-репозиторий, помеченный как template, чтобы им можно было пользоваться в Scaffolder.',

	nameLabel: 'Название шаблона',
	namePlaceholder: 'Node.js Service',
	slugLabel: 'Слаг',
	slugPlaceholder: 'nodejs-service',
	slugDescription: 'Только латинские буквы в нижнем регистре, цифры и дефис.',
	descriptionLabel: 'Описание',
	descriptionPlaceholder: 'Что генерирует шаблон',
	tagsLabel: 'Теги',
	tagsPlaceholder: 'typescript, docker, api',

	integrationLabel: 'SCM-интеграция',
	integrationPlaceholder: 'Выберите интеграцию',
	integrationRequiredError: 'Выберите интеграцию',

	repoLabel: 'Template-репозиторий',
	repoDescription:
		'Только репозитории, помеченные на GitHub как template, можно использовать для генерации.',
	repoRequiredError: 'Выберите репозиторий-шаблон',
	repoPickerHint: 'Сначала выберите SCM-интеграцию — покажем её репозитории.',
	repoPickerEmptyTitle: 'Репозиториев не найдено',
	repoPickerEmptyDescription:
		'На этом GitHub-аккаунте нет доступных репозиториев.',
	repoTemplateBadge: 'Template',
	repoNotTemplateBadge: 'Не template',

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
