import {
	AuditAction,
	type AuditEventType,
	AuditTargetType,
} from '@/entities/audit-event';
import { pageConfig } from '@/shared/config/page.config';

export const getTargetHref = (event: AuditEventType): string | null => {
	switch (event.target.type) {
		case AuditTargetType.SERVICE:
			return pageConfig.service(event.target.id);
		case AuditTargetType.TEMPLATE:
			return pageConfig.template(event.target.id);
		case AuditTargetType.TEAM:
			return pageConfig.team(event.target.id);
		// A deleted user has no page left to open.
		case AuditTargetType.USER:
			return event.action === AuditAction.USER_DELETED
				? pageConfig.adminUsers
				: pageConfig.user(event.target.id);
		case AuditTargetType.INTEGRATION:
			return pageConfig.adminIntegrations;
		default:
			return null;
	}
};
