import type { AuditEventType } from '@/entities/audit-event';
import { filterAuditEvents } from '@/shared/api/audit/lib/filter-audit-events';
import type { AuditFiltersType } from '@/shared/api/audit/types';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const auditRepository = {
	// The audit endpoint returns an unfiltered list.
	async list(
		filters: AuditFiltersType = {},
		options: { throwOnError?: boolean } = {},
	): Promise<AuditEventType[]> {
		try {
			const response = await apiClient.get<AuditEventType[]>(
				API_URLS.auditEvents,
			);

			return filterAuditEvents(response.data, filters);
		} catch (error) {
			if (options.throwOnError) {
				throw error;
			}
			console.error(error);
			return [];
		}
	},
};
