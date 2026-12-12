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
	kindLabel: 'тип',
	actionsAriaLabel: 'Действия: {name}',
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
	name: {
		field: 'Название',
		required: 'Введите название',
	},
	provider: {
		field: 'Провайдер',
		required: 'Введите провайдера',
	},
	kind: {
		field: 'Тип',
	},
	status: {
		field: 'Статус',
	},
	description: {
		field: 'Описание',
		required: 'Введите описание',
	},
	configUrl: {
		field: 'Ссылка на настройку',
	},
	docsUrl: {
		field: 'Ссылка на документацию',
	},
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
	token: {
		label: 'GitHub-токен',
		placeholder: 'ghp_...',
		required: 'Введите токен',
	},
	connectSubmit: 'Проверить и подключить',
	webhookTitle: 'Интеграция подключена',
	webhookInstructions:
		'Добавьте эти данные в настройках webhook репозитория или организации на GitHub: Settings → Webhooks → Add webhook. Content type — application/json, события — push и pull_request.',
	webhookUrlLabel: 'Payload URL',
	webhookSecretLabel: 'Secret',
	copyLabel: 'Скопировать',
	done: 'Готово',
	reposTitle: 'Репозитории',
	reposEmptyTitle: 'Репозиториев не найдено',
	reposEmptyDescription: 'На подключённом аккаунте нет доступных репозиториев.',
	reposPrivateLabel: 'Приватный',
	reposPublicLabel: 'Публичный',
	reposDefaultBranchLabel: 'ветка по умолчанию',
	reposUpdatedLabel: 'обновлён',
	close: 'Закрыть',
} as const;

export const GITHUB_TOKEN_CREATE_URL =
	'https://github.com/settings/tokens/new?scopes=repo&description=DevGate';

export const PROVIDER_CONNECT_LABELS = {
	github: {
		title: ADMIN_INTEGRATIONS_MODAL_LABELS.connectTitle,
		scopeHint: ADMIN_INTEGRATIONS_MODAL_LABELS.tokenScopeHint,
		createTokenLink: ADMIN_INTEGRATIONS_MODAL_LABELS.createTokenLink,
		tokenLabel: ADMIN_INTEGRATIONS_MODAL_LABELS.token.label,
		tokenPlaceholder: ADMIN_INTEGRATIONS_MODAL_LABELS.token.placeholder,
		webhookInstructions: ADMIN_INTEGRATIONS_MODAL_LABELS.webhookInstructions,
		webhookSecretLabel: ADMIN_INTEGRATIONS_MODAL_LABELS.webhookSecretLabel,
	},
	gitlab: {
		title: 'Подключить GitLab',
		scopeHint:
			'Нужен Personal Access Token со scopes api, read_api и read_repository.',
		createTokenLink: 'Создать токен в GitLab',
		tokenLabel: 'GitLab-токен',
		tokenPlaceholder: 'glpat-...',
		webhookInstructions:
			'Добавьте webhook в проект или группу GitLab: Settings → Webhooks. URL — значение Payload URL, Secret Token — значение ниже. События — Push events и Merge request events.',
		webhookSecretLabel: 'Secret Token',
	},
} as const;
