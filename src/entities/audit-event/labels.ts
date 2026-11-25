import { AuditAction } from '@/entities/audit-event';

// Lives in `entities/` (not `views/admin-audit`) so lower/parallel layers —
// `widgets/activity-panel`, `views/notification-settings` — can reuse it
// without a views→views or widgets→views layering violation.
export const AUDIT_ACTION_LABEL: Record<AuditAction, string> = {
	[AuditAction.PROJECT_CREATED]: 'Создание проекта',
	[AuditAction.PROJECT_UPDATED]: 'Изменение проекта',
	[AuditAction.PROJECT_DELETED]: 'Удаление проекта',
	[AuditAction.SERVICE_CREATED]: 'Создание сервиса',
	[AuditAction.SERVICE_UPDATED]: 'Изменение сервиса',
	[AuditAction.SERVICE_DELETED]: 'Удаление сервиса',
	[AuditAction.TEMPLATE_USED]: 'Запуск шаблона',
	[AuditAction.SECRET_CREATED]: 'Создание секрета',
	[AuditAction.SECRET_UPDATED]: 'Изменение секрета',
	[AuditAction.SECRET_DELETED]: 'Удаление секрета',
	[AuditAction.SECRET_ROTATED]: 'Ротация секрета',
	[AuditAction.ROLE_CHANGED]: 'Смена роли',
	[AuditAction.TEAM_MEMBER_ADDED]: 'Добавлен участник',
	[AuditAction.TEAM_MEMBER_REMOVED]: 'Удалён участник',
	[AuditAction.TEAM_MEMBER_UPDATED]: 'Изменён участник',
	[AuditAction.TEAM_CREATED]: 'Создание команды',
	[AuditAction.TEAM_UPDATED]: 'Изменение команды',
	[AuditAction.TEAM_DELETED]: 'Удаление команды',
	[AuditAction.INTEGRATION_CONNECTED]: 'Подключена интеграция',
	[AuditAction.INTEGRATION_DISCONNECTED]: 'Отключена интеграция',
	[AuditAction.USER_CREATED]: 'Создание пользователя',
	[AuditAction.USER_DELETED]: 'Удаление пользователя',
	[AuditAction.USER_UPDATED]: 'Изменение пользователя',
	[AuditAction.ORGANIZATION_CREATED]: 'Создание организации',
	[AuditAction.DEPARTMENT_CREATED]: 'Создание отдела',
	[AuditAction.DEPARTMENT_UPDATED]: 'Изменение отдела',
	[AuditAction.DEPARTMENT_DELETED]: 'Удаление отдела',
	[AuditAction.SUMMARY_GENERATED]: 'Генерация саммари',
	[AuditAction.README_GENERATED]: 'Генерация README',
	[AuditAction.README_GENERATION_FAILED]: 'Ошибка генерации README',
	[AuditAction.README_REVIEW_REQUESTED]: 'README отправлен на ревью',
	[AuditAction.README_REVIEW_EDITED]: 'README отредактирован на ревью',
	[AuditAction.README_REVIEW_APPROVED]: 'README одобрен',
	[AuditAction.README_REVIEW_REJECTED]: 'README отклонён',
	[AuditAction.README_TEMPLATE_CREATED]: 'Создание шаблона README',
	[AuditAction.README_TEMPLATE_UPDATED]: 'Изменение шаблона README',
	[AuditAction.README_TEMPLATE_DELETED]: 'Удаление шаблона README',
	[AuditAction.README_SETTINGS_UPDATED]: 'Изменение настроек README',
};

export const getAuditActionLabel = (action: string): string =>
	AUDIT_ACTION_LABEL[action as AuditAction] ?? action;
