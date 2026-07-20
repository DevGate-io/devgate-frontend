import { IntegrationKind, IntegrationStatus } from '@/entities/integration';

export const ADMIN_INTEGRATIONS_LABELS = {
	title: 'Интеграции',
	description: 'Подключения к SCM, CI/CD, мониторингу и сторонним сервисам.',
	emptyTitle: 'Интеграций пока нет',
	emptyDescription: 'Добавьте первую интеграцию кнопкой выше.',
	lastSyncedLabel: 'последняя синхронизация',
	neverSynced: 'не синхронизировано',
	configLink: 'Настройка',
	docsLink: 'Документация',
	addIntegration: 'Добавить интеграцию',
	connectButton: 'Подключить',
	reposButton: 'Репозитории',
} as const;

export const KIND_LABEL: Record<IntegrationKind, string> = {
	[IntegrationKind.SCM]: 'SCM',
	[IntegrationKind.CI]: 'CI/CD',
	[IntegrationKind.MONITORING]: 'Monitoring',
	[IntegrationKind.CHAT]: 'Chat',
	[IntegrationKind.QUALITY]: 'Quality',
};

export const KIND_OPTIONS: Array<{ value: IntegrationKind; label: string }> = [
	{ value: IntegrationKind.SCM, label: KIND_LABEL[IntegrationKind.SCM] },
	{ value: IntegrationKind.CI, label: KIND_LABEL[IntegrationKind.CI] },
	{
		value: IntegrationKind.MONITORING,
		label: KIND_LABEL[IntegrationKind.MONITORING],
	},
	{ value: IntegrationKind.CHAT, label: KIND_LABEL[IntegrationKind.CHAT] },
	{
		value: IntegrationKind.QUALITY,
		label: KIND_LABEL[IntegrationKind.QUALITY],
	},
];

export const STATUS_LABEL: Record<IntegrationStatus, string> = {
	[IntegrationStatus.CONNECTED]: 'Подключено',
	[IntegrationStatus.ERROR]: 'Ошибка',
	[IntegrationStatus.DISABLED]: 'Отключено',
};

export const STATUS_OPTIONS: Array<{
	value: IntegrationStatus;
	label: string;
}> = [
	{
		value: IntegrationStatus.CONNECTED,
		label: STATUS_LABEL[IntegrationStatus.CONNECTED],
	},
	{
		value: IntegrationStatus.ERROR,
		label: STATUS_LABEL[IntegrationStatus.ERROR],
	},
	{
		value: IntegrationStatus.DISABLED,
		label: STATUS_LABEL[IntegrationStatus.DISABLED],
	},
];

export const STATUS_COLOR: Record<IntegrationStatus, string> = {
	[IntegrationStatus.CONNECTED]: 'mint',
	[IntegrationStatus.ERROR]: 'danger',
	[IntegrationStatus.DISABLED]: 'gray',
};

export const ADMIN_INTEGRATIONS_MODAL_LABELS = {
	createTitle: 'Создать интеграцию',
	editTitle: 'Изменить интеграцию',
	deleteTitle: 'Удалить интеграцию',
	deleteConfirm: 'Вы уверены, что хотите удалить интеграцию',
	deleteConfirmDetail: 'Это действие нельзя отменить.',
	cancel: 'Отмена',
	create: 'Создать',
	save: 'Сохранить',
	delete: 'Удалить',
	fieldName: 'Название',
	fieldProvider: 'Провайдер',
	fieldKind: 'Тип',
	fieldStatus: 'Статус',
	fieldDescription: 'Описание',
	fieldConfigUrl: 'Ссылка на настройку',
	fieldDocsUrl: 'Ссылка на документацию',
	nameRequired: 'Введите название',
	providerRequired: 'Введите провайдера',
	descriptionRequired: 'Введите описание',
	createSuccessTitle: 'Интеграция создана',
	createSuccessMessage: 'Новая интеграция добавлена в систему.',
	updateSuccessTitle: 'Интеграция обновлена',
	updateSuccessMessage: 'Изменения сохранены.',
	deleteSuccessTitle: 'Интеграция удалена',
	deleteSuccessMessage: 'Интеграция удалена из системы.',
	errorTitle: 'Не удалось выполнить операцию',
	errorMessage: 'Попробуйте ещё раз через несколько секунд.',
	editIntegration: 'Редактировать интеграцию',
	deleteIntegration: 'Удалить интеграцию',
	connectTitle: 'Подключить GitHub',
	tokenScopeHint:
		'Нужен Personal Access Token с правами repo (или public_repo для публичных репозиториев).',
	createTokenLink: 'Создать токен на GitHub',
	tokenLabel: 'GitHub-токен',
	tokenPlaceholder: 'ghp_...',
	tokenRequired: 'Введите токен',
	connectSubmit: 'Проверить и подключить',
	webhookTitle: 'Интеграция подключена',
	webhookInstructions:
		'Добавьте эти данные в настройках webhook репозитория или организации на GitHub: Settings → Webhooks → Add webhook. Content type — application/json, события — push и pull_request.',
	webhookUrlLabel: 'Payload URL',
	webhookSecretLabel: 'Secret',
	copyLabel: 'Скопировать',
	done: 'Готово',
	reposTitle: 'Репозитории GitHub',
	reposEmptyTitle: 'Репозиториев не найдено',
	reposEmptyDescription: 'На этом GitHub-аккаунте нет доступных репозиториев.',
	reposPrivateLabel: 'Приватный',
	reposPublicLabel: 'Публичный',
	reposDefaultBranchLabel: 'ветка по умолчанию',
	reposUpdatedLabel: 'обновлён',
	close: 'Закрыть',
} as const;
