'use client';

import { useQuery } from 'react-query';
import { TEAM_QUERY_KEYS } from '@/shared/api/teams/query-keys';
import { teamsRepository } from '@/shared/api/teams/repository';
import { useCurrentUser } from '@/shared/config/app-providers/auth-provider';
import { buildTeamContacts } from '@/widgets/activity-panel/lib/build-team-contacts';

export const usePanelContacts = () => {
	const { user, isLoading: isSessionLoading } = useCurrentUser();
	const userId = user?.id;
	const query = useQuery(
		[TEAM_QUERY_KEYS.LIST, userId],
		async () => {
			if (!userId) {
				return [];
			}
			const teams = await teamsRepository.list({}, { throwOnError: true });
			return buildTeamContacts(teams, userId);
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
