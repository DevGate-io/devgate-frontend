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
	department: {
		placeholder: 'Выберите отдел',
		required: 'Выберите отдел для команды',
		loading: 'Загружаем отделы…',
		unavailable: 'Не удалось загрузить отделы. Обновите страницу.',
		empty: 'Сначала добавьте отдел в структуру организации.',
		noMatch: 'Отделы не найдены',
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
