'use client';

import { useQuery } from 'react-query';
import { INTEGRATION_QUERY_KEYS } from '@/shared/api/integrations/query-keys';
import { integrationsRepository } from '@/shared/api/integrations/repository';

export const useIntegrationRepos = (
	id: string | undefined,
	enabled: boolean,
) => {
	return useQuery(
		[INTEGRATION_QUERY_KEYS.REPOS, id],
		() => integrationsRepository.getRepositories(id as string),
		{ enabled: enabled && id != null },
	);
};
