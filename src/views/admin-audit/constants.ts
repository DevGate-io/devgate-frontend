import { AuditAction, AuditTargetType } from '@/entities/audit-event';
import { AUDIT_ACTION_LABEL } from '@/entities/audit-event/labels';

export { AUDIT_ACTION_LABEL };

export const ADMIN_AUDIT_LABELS = {
	title: 'Audit-лог',
	description:
		'Хронология критических действий: создание/изменение/удаление сервисов, смена ролей, подключение интеграций.',
	emptyTitle: 'Событий не найдено',
	emptyDescription: 'Снимите часть фильтров или расширьте диапазон дат.',
	headers: ['Когда', 'Актор', 'Действие', 'Объект'],
	headerTarget: 'Объект',
	filterAction: 'Действие',
	filterActor: 'Актор',
	filterFrom: 'С',
	filterTo: 'По',
	resetFilters: 'Сбросить',
	allActions: 'Все действия',
	allActors: 'Все акторы',
	unknownActor: 'Неизвестный актор',
	paginationLabel: 'Пагинация audit-лога',
} as const;

export const AUDIT_ACTION_COLOR: Record<AuditAction, string> = {
	[AuditAction.PROJECT_CREATED]: 'mint',
	[AuditAction.PROJECT_UPDATED]: 'sky',
	[AuditAction.PROJECT_DELETED]: 'danger',
	[AuditAction.SERVICE_CREATED]: 'mint',
	[AuditAction.SERVICE_UPDATED]: 'sky',
	[AuditAction.SERVICE_DELETED]: 'danger',
	[AuditAction.TEMPLATE_USED]: 'lavender',
	[AuditAction.ROLE_CHANGED]: 'peach',
	[AuditAction.TEAM_MEMBER_ADDED]: 'mint',
	[AuditAction.TEAM_MEMBER_REMOVED]: 'gray',
	[AuditAction.TEAM_MEMBER_UPDATED]: 'sky',
	[AuditAction.TEAM_CREATED]: 'mint',
	[AuditAction.TEAM_UPDATED]: 'sky',
	[AuditAction.TEAM_DELETED]: 'danger',
	[AuditAction.INTEGRATION_CONNECTED]: 'mint',
	[AuditAction.INTEGRATION_DISCONNECTED]: 'gray',
	[AuditAction.USER_CREATED]: 'mint',
	[AuditAction.USER_UPDATED]: 'sky',
	[AuditAction.USER_DELETED]: 'danger',
	[AuditAction.ORGANIZATION_CREATED]: 'mint',
	[AuditAction.DEPARTMENT_CREATED]: 'mint',
	[AuditAction.DEPARTMENT_UPDATED]: 'sky',
	[AuditAction.DEPARTMENT_DELETED]: 'danger',
};

export const TARGET_TYPE_LABEL: Record<AuditTargetType, string> = {
	[AuditTargetType.PROJECT]: 'Проект',
	[AuditTargetType.SERVICE]: 'Сервис',
	[AuditTargetType.TEMPLATE]: 'Шаблон',
	[AuditTargetType.TEAM]: 'Команда',
	[AuditTargetType.USER]: 'Пользователь',
	[AuditTargetType.INTEGRATION]: 'Интеграция',
	[AuditTargetType.ORGANIZATION]: 'Организация',
	[AuditTargetType.DEPARTMENT]: 'Отдел',
};

export const ADMIN_AUDIT_PARAM_KEYS = {
	action: 'action',
	actor: 'actor',
	from: 'from',
	to: 'to',
	page: 'page',
} as const;

export const ADMIN_AUDIT_PAGE_SIZE = 20;

export const ACTION_OPTIONS: Array<{ value: AuditAction; label: string }> =
	Object.values(AuditAction).map((value) => ({
		value,
		label: AUDIT_ACTION_LABEL[value],
	}));
