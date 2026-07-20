'use client';

import { useQuery } from 'react-query';
import { getIntegrationRepos } from '@/shared/api/integrations/get-integration-repos';
import { INTEGRATION_QUERY_KEYS } from '@/shared/api/integrations/query-keys';

export const useIntegrationRepos = (
	id: string | undefined,
	enabled: boolean,
) => {
	return useQuery(
		[INTEGRATION_QUERY_KEYS.REPOS, id],
		() => getIntegrationRepos(id as string),
		{ enabled: enabled && id != null },
	);
};
