import type { AuditAction } from '@/entities/audit-event';

export type AuditFiltersType = {
	action?: AuditAction[];
	actorIds?: string[];
	from?: string;
	to?: string;
};
