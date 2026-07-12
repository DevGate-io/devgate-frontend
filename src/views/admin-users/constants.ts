export const ADMIN_USERS_LABELS = {
	title: 'Пользователи',
	description:
		'Список аккаунтов платформы. Меняйте роль участника напрямую — изменение применится сразу.',
	emptyTitle: 'Пользователей нет',
	emptyDescription: 'Список появится после первой регистрации.',
	searchLabel: 'Поиск',
	searchPlaceholder: 'Имя или email',
	lastLoginLabel: 'Последний вход',
	neverLoggedIn: 'не входил',
	headerName: 'Пользователь',
	headerEmail: 'Email',
	headerRole: 'Роль',
	headerLastLogin: 'Последний вход',
} as const;

export const ADMIN_USERS_SEARCH_PARAM = 'q';

export const ADMIN_USERS_MODAL_LABELS = {
	createTitle: 'Создать пользователя',
	editTitle: 'Изменить пользователя',
	confirm: 'Подтвердить',
	create: 'Создать',
	save: 'Сохранить',
	addUser: 'Добавить пользователя',
	fieldFullName: 'Полное имя',
	fieldEmail: 'Email',
	fieldPassword: 'Пароль',
	fieldRole: 'Роль',
	fullNameRequired: 'Введите полное имя',
	emailRequired: 'Введите email',
	emailInvalid: 'Неверный формат email',
	passwordRequired: 'Введите пароль',
	passwordMin: 'Пароль должен содержать минимум 8 символов',
	createSuccessTitle: 'Пользователь создан',
	createSuccessMessage: 'Новый аккаунт добавлен в систему.',
	updateSuccessTitle: 'Пользователь обновлён',
	updateSuccessMessage: 'Данные аккаунта сохранены.',
	editUser: 'Редактировать пользователя',
	deleteUser: 'Удалить пользователя',
	actions: 'Действия',
} as const;
