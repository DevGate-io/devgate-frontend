import type { AuditEventType } from '@/entities/audit-event';
import {
	type AuditFiltersType,
	matchesAction,
	matchesActor,
	matchesDateRange,
} from '@/shared/api/audit/get-audit-events';
import { apiClient } from '@/shared/api/client.server';
import { API_URLS } from '@/shared/config/api-urls';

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
