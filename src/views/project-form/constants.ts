export const PROJECT_FORM_LABELS = {
	title: 'Создание проекта',
	description:
		'Зарегистрируйте новый проект в DevGate. Сервисы можно добавить позже.',

	nameLabel: 'Название проекта',
	namePlaceholder: 'Payments',
	slugLabel: 'Слаг',
	slugPlaceholder: 'proj-payments',
	slugDescription: 'Только латинские буквы в нижнем регистре, цифры и дефис.',
	descriptionLabel: 'Описание',
	descriptionPlaceholder: 'Чем занимается проект',
	teamLabel: 'Команда-владелец',
	teamPlaceholder: 'Выберите команду',

	cancel: 'Отмена',
	submit: 'Создать проект',
	successTitle: 'Проект создан',
	successMessage: 'Проект добавлен в каталог.',
	errorTitle: 'Не удалось создать проект',
	errorMessage: 'Проверьте поля и попробуйте ещё раз.',

	editTitle: 'Редактирование проекта',
	editDescription:
		'Обновите информацию о проекте. Изменения сохранятся после нажатия «Сохранить».',
	editSubmit: 'Сохранить',
	editSuccessTitle: 'Проект обновлён',
	editSuccessMessage: 'Изменения сохранены.',
	editErrorTitle: 'Не удалось сохранить',
} as const;
