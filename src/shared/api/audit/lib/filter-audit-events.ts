import type { AuditAction, AuditEventType } from '@/entities/audit-event';
import type { AuditFiltersType } from '@/shared/api/audit/types';

const matchesAction = (
	event: AuditEventType,
	actions: AuditAction[] | undefined,
): boolean =>
	!actions ||
	actions.length === 0 ||
	actions.includes(event.action as AuditAction);

const matchesActor = (
	event: AuditEventType,
	actorIds: string[] | undefined,
): boolean =>
	!actorIds || actorIds.length === 0 || actorIds.includes(event.actorId);

const matchesDateRange = (
	event: AuditEventType,
	from: string | undefined,
	to: string | undefined,
): boolean => {
	const eventTime = new Date(event.createdAt).getTime();

	if (from) {
		const fromTime = new Date(from).getTime();
		if (!Number.isNaN(fromTime) && eventTime < fromTime) {
			return false;
		}
	}

	if (to) {
		const toTime = new Date(to).getTime() + 24 * 60 * 60 * 1000;

		if (!Number.isNaN(toTime) && eventTime > toTime) {
			return false;
		}
	}

	return true;
};

export const filterAuditEvents = (
	events: AuditEventType[],
	filters: AuditFiltersType,
): AuditEventType[] =>
	events.filter(
		(event) =>
			matchesAction(event, filters.action) &&
			matchesActor(event, filters.actorIds) &&
			matchesDateRange(event, filters.from, filters.to),
	);
