export const TEAM_FORM_LABELS = {
	title: 'Создание команды',
	description:
		'Зарегистрируйте новую команду в DevGate. Участников можно добавить позже.',

	name: {
		label: 'Название команды',
		placeholder: 'Platform',
	},
	slug: {
		label: 'Слаг',
		placeholder: 'team-platform',
		description: 'Только латинские буквы в нижнем регистре, цифры и дефис.',
	},
	descriptionField: {
		label: 'Описание',
		placeholder: 'Чем занимается команда',
	},

	cancel: 'Отмена',
	submit: 'Создать команду',
	successTitle: 'Команда создана',
	successMessage: 'Команда добавлена в каталог.',
	errorTitle: 'Не удалось создать команду',
	errorMessage: 'Проверьте поля и попробуйте ещё раз.',

	editTitle: 'Редактирование команды',
	editDescription:
		'Обновите информацию о команде. Изменения сохранятся после нажатия «Сохранить».',
	editSubmit: 'Сохранить',
	editSuccessTitle: 'Команда обновлена',
	editSuccessMessage: 'Изменения сохранены.',
	editErrorTitle: 'Не удалось сохранить',
} as const;
