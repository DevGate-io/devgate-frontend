'use client';

import { useQuery } from 'react-query';
import { getAuditActionLabel } from '@/entities/audit-event/labels';
import { AUDIT_QUERY_KEYS } from '@/shared/api/audit/query-keys';
import { auditRepository } from '@/shared/api/audit/repository';
import { useCurrentUser } from '@/shared/config/app-providers/auth-provider';
import { formatDateTime } from '@/shared/lib/format-date-time';
import { RECENT_ACTIVITY_LIMIT } from '@/widgets/activity-panel/constants';
import { getNotificationAppearance } from '@/widgets/activity-panel/lib/get-notification-appearance';
import type { ActivityItemType } from '@/widgets/activity-panel/types';

export const usePanelActivity = () => {
	const { user, isLoading: isSessionLoading } = useCurrentUser();
	const userId = user?.id;
	const query = useQuery(
		[AUDIT_QUERY_KEYS.LIST, userId],
		async (): Promise<ActivityItemType[]> => {
			if (!userId) {
				return [];
			}
			const events = await auditRepository.list(
				{ actorIds: [userId] },
				{ throwOnError: true },
			);

			return events
				.filter((event) => event.action)
				.slice(0, RECENT_ACTIVITY_LIMIT)
				.map((event) => {
					const label = getAuditActionLabel(event.action);
					const target = event.target?.label;
					return {
						id: event.id,
						text: target ? `${label} · ${target}` : label,
						occurredAt: event.createdAt,
						occurredAtLabel: formatDateTime(event.createdAt),
						tone: getNotificationAppearance(event.action).tone,
					};
				});
		},
		{ enabled: Boolean(userId), refetchOnWindowFocus: true },
	);

	return {
		state: {
			data: query.data,
			isLoading: isSessionLoading || query.isLoading,
			isError: query.isError,
		},
		handlers: { handleRetry: () => void query.refetch() },
	};
};
