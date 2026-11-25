import type { AuditAction, AuditEventType } from '@/entities/audit-event';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type AuditFiltersType = {
	action?: AuditAction[];
	actorIds?: string[];
	from?: string;
	to?: string;
};

export const matchesAction = (
	event: AuditEventType,
	actions: AuditAction[] | undefined,
): boolean =>
	!actions ||
	actions.length === 0 ||
	actions.includes(event.action as AuditAction);

export const matchesActor = (
	event: AuditEventType,
	actorIds: string[] | undefined,
): boolean =>
	!actorIds || actorIds.length === 0 || actorIds.includes(event.actorId);

export const matchesDateRange = (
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

// GET /audit не принимает query-параметров, поэтому фильтрация выполняется на клиенте
export const getAuditEvents = async (
	filters: AuditFiltersType = {},
): Promise<AuditEventType[]> => {
	try {
		const response = await apiClient.get<AuditEventType[]>(
			API_URLS.auditEvents,
		);

		return response.data.filter(
			(event) =>
				matchesAction(event, filters.action) &&
				matchesActor(event, filters.actorIds) &&
				matchesDateRange(event, filters.from, filters.to),
		);
	} catch (error) {
		console.error(error);
		return [];
	}
};
