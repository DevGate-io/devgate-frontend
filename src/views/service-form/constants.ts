import { ServiceEnvironmentName } from '@/entities/service';

export const SERVICE_FORM_LABELS = {
	title: 'Создание сервиса',
	description:
		'Зарегистрируйте новый сервис в каталоге DevGate. Часть полей можно заполнить позже.',

	identificationTitle: 'Идентификация',
	ownershipTitle: 'Владение и язык',
	linksTitle: 'Внешние ссылки',
	metadataTitle: 'Метаданные',

	name: {
		label: 'Имя сервиса',
		placeholder: 'payments-api',
	},
	slug: {
		label: 'Слаг',
		placeholder: 'payments-api',
		description: 'Только латинские буквы в нижнем регистре, цифры и дефис.',
	},
	descriptionField: {
		label: 'Описание',
		placeholder: 'Зачем нужен этот сервис в одном предложении',
	},

	ownerTeam: {
		label: 'Команда-владелец',
		placeholder: 'Выбрать команду',
	},
	project: {
		label: 'Проект',
		placeholder: 'Выбрать проект',
	},
	language: {
		label: 'Язык',
		placeholder: 'Выбрать',
	},

	repoUrl: {
		label: 'Репозиторий',
		placeholder: 'https://github.com/your-org/service',
	},
	pipelineUrl: {
		label: 'Pipeline (CI)',
		placeholder: 'https://ci.devgate.local/service',
	},
	docsUrl: {
		label: 'Документация',
		placeholder: 'https://docs.devgate.local/service',
	},

	tags: {
		label: 'Теги',
		placeholder: 'Введите тег и нажмите Enter',
	},
	environments: {
		label: 'Окружения',
		placeholder: 'dev, stage, prod',
	},

	cancel: 'Отмена',
	submit: 'Создать сервис',
	successTitle: 'Сервис создан',
	successMessage: 'Запись добавлена в каталог.',
	errorTitle: 'Не удалось создать сервис',
	errorMessage: 'Проверьте поля и попробуйте ещё раз.',

	editTitle: 'Редактирование сервиса',
	editDescription:
		'Обновите метаданные сервиса. Изменения сохранятся после нажатия «Сохранить».',
	editSubmit: 'Сохранить',
	editSuccessTitle: 'Сервис обновлён',
	editSuccessMessage: 'Изменения сохранены.',
	editErrorTitle: 'Не удалось сохранить',
	editLink: 'Редактировать',
} as const;

export const LANGUAGE_OPTIONS: Array<{ value: string; label: string }> = [
	{ value: 'TypeScript', label: 'TypeScript' },
	{ value: 'JavaScript', label: 'JavaScript' },
	{ value: 'Go', label: 'Go' },
	{ value: 'Python', label: 'Python' },
	{ value: 'Rust', label: 'Rust' },
	{ value: 'Java', label: 'Java' },
	{ value: 'Kotlin', label: 'Kotlin' },
	{ value: 'Other', label: 'Другой' },
];

export const ENVIRONMENT_OPTIONS: Array<{ value: string; label: string }> = [
	{ value: ServiceEnvironmentName.DEV, label: 'dev' },
	{ value: ServiceEnvironmentName.STAGE, label: 'stage' },
	{ value: ServiceEnvironmentName.PROD, label: 'production' },
];
