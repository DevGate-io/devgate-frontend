export const PROJECT_FORM_LABELS = {
	title: 'Создание проекта',
	description:
		'Зарегистрируйте новый проект в DevGate. Сервисы можно добавить позже.',

	name: {
		label: 'Название проекта',
		placeholder: 'Payments',
	},
	slug: {
		label: 'Слаг',
		placeholder: 'proj-payments',
		description: 'Только латинские буквы в нижнем регистре, цифры и дефис.',
	},
	descriptionField: {
		label: 'Описание',
		placeholder: 'Чем занимается проект',
	},
	team: {
		label: 'Команда-владелец',
		placeholder: 'Выберите команду',
	},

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
