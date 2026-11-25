export enum AuditAction {
	PROJECT_CREATED = 'project.created',
	PROJECT_UPDATED = 'project.updated',
	PROJECT_DELETED = 'project.deleted',

	SERVICE_CREATED = 'service.created',
	SERVICE_UPDATED = 'service.updated',
	SERVICE_DELETED = 'service.deleted',

	TEMPLATE_USED = 'template.used',

	SECRET_CREATED = 'secret.created',
	SECRET_UPDATED = 'secret.updated',
	SECRET_DELETED = 'secret.deleted',
	SECRET_ROTATED = 'secret.rotated',

	TEAM_MEMBER_ADDED = 'team.member.added',
	TEAM_MEMBER_REMOVED = 'team.member.removed',
	TEAM_MEMBER_UPDATED = 'team.member.updated',

	TEAM_CREATED = 'team.created',
	TEAM_UPDATED = 'team.updated',
	TEAM_DELETED = 'team.deleted',

	INTEGRATION_CONNECTED = 'integration.connected',
	INTEGRATION_DISCONNECTED = 'integration.disconnected',

	USER_DELETED = 'user.deleted',
	USER_CREATED = 'user.created',
	USER_UPDATED = 'user.updated',
	ROLE_CHANGED = 'user.role_changed',

	ORGANIZATION_CREATED = 'organization.created',

	DEPARTMENT_CREATED = 'department.created',
	DEPARTMENT_UPDATED = 'department.updated',
	DEPARTMENT_DELETED = 'department.deleted',

	SUMMARY_GENERATED = 'summary.generated',

	README_GENERATED = 'readme.generated',
	README_GENERATION_FAILED = 'readme.generation.failed',
	README_REVIEW_REQUESTED = 'readme.review.requested',
	README_REVIEW_EDITED = 'readme.review.edited',
	README_REVIEW_APPROVED = 'readme.review.approved',
	README_REVIEW_REJECTED = 'readme.review.rejected',
	README_TEMPLATE_CREATED = 'readme.template.created',
	README_TEMPLATE_UPDATED = 'readme.template.updated',
	README_TEMPLATE_DELETED = 'readme.template.deleted',
	README_SETTINGS_UPDATED = 'readme.settings.updated',
}

export enum AuditTargetType {
	PROJECT = 'project',
	SERVICE = 'service',
	TEMPLATE = 'template',
	SECRET = 'secret',
	TEAM = 'team',
	USER = 'user',
	INTEGRATION = 'integration',
	ORGANIZATION = 'organization',
	DEPARTMENT = 'department',
	SUMMARY = 'summary',
	README_GENERATION = 'readme-generation',
	README_TEMPLATE = 'readme-template',
}

export type AuditEventType = {
	id: number;
	action: AuditAction | string;
	actorId: string;
	createdAt: string;
	payload: Record<string, string | number | boolean> | null;
	target: {
		id: string;
		label: string;
		type: AuditTargetType | string;
	};
};
