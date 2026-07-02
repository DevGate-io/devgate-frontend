export const TEAM_FORM_LABELS = {
	title: 'Создание команды',
	description:
		'Зарегистрируйте новую команду в DevGate. Участников можно добавить позже.',

	nameLabel: 'Название команды',
	namePlaceholder: 'Platform',
	slugLabel: 'Слаг',
	slugPlaceholder: 'team-platform',
	slugDescription: 'Только латинские буквы в нижнем регистре, цифры и дефис.',
	descriptionLabel: 'Описание',
	descriptionPlaceholder: 'Чем занимается команда',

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
