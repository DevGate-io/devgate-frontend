'use client';

import { useQuery } from 'react-query';
import { Role } from '@/entities/user';
import { getIntegrations } from '@/shared/api/integrations/get-integrations';
import { INTEGRATION_QUERY_KEYS } from '@/shared/api/integrations/query-keys';
import { getCurrentReadme } from '@/shared/api/readme/get-current-readme';
import { getReadmeGenerations } from '@/shared/api/readme/get-readme-generations';
import { getReadmeProviders } from '@/shared/api/readme/get-readme-providers';
import { getReadmeSettings } from '@/shared/api/readme/get-readme-settings';
import { getReadmeTemplates } from '@/shared/api/readme/get-readme-templates';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { useSession } from '@/shared/hooks/use-session';

const ACTIVE_STATUSES = new Set(['queued', 'running']);
const REVIEWER_ROLES = new Set<Role>([Role.ADMIN, Role.MANAGER, Role.DEVOPS]);

export const useReadmeDocs = (serviceId: string) => {
	const session = useSession();
	const isAdmin = session.data?.role === Role.ADMIN;
	const isReviewer = session.data?.role
		? REVIEWER_ROLES.has(session.data.role)
		: false;

	const generationsQuery = useQuery(
		[README_QUERY_KEYS.GENERATIONS, serviceId],
		async () => {
			const page = await getReadmeGenerations(serviceId, {
				limit: 20,
				offset: 0,
			});
			return page.items;
		},
		{
			refetchInterval: (data) =>
				data?.some((generation) => ACTIVE_STATUSES.has(generation.status))
					? 2500
					: 15000,
		},
	);
	const hasActiveGeneration =
		generationsQuery.data?.some((generation) =>
			ACTIVE_STATUSES.has(generation.status),
		) ?? false;

	const settingsQuery = useQuery(
		[README_QUERY_KEYS.SETTINGS, serviceId],
		() => getReadmeSettings(serviceId),
		{ refetchInterval: hasActiveGeneration ? 4000 : false },
	);
	const currentQuery = useQuery(
		[README_QUERY_KEYS.CURRENT, serviceId],
		() => getCurrentReadme(serviceId),
		{ refetchInterval: hasActiveGeneration ? 4000 : false },
	);
	const templatesQuery = useQuery([README_QUERY_KEYS.TEMPLATES], () =>
		getReadmeTemplates(),
	);
	const providersQuery = useQuery(
		[README_QUERY_KEYS.PROVIDERS],
		() => getReadmeProviders(),
		{ enabled: isAdmin },
	);
	const integrationsQuery = useQuery(
		INTEGRATION_QUERY_KEYS.LIST,
		getIntegrations,
		{
			enabled: isAdmin,
		},
	);

	return {
		session,
		isAdmin,
		isReviewer,
		settings: settingsQuery.data,
		current: currentQuery.data ?? null,
		generations: generationsQuery.data ?? [],
		templates: templatesQuery.data ?? [],
		providers: providersQuery.data ?? [],
		integrations: integrationsQuery.data ?? [],
		isLoading:
			settingsQuery.isLoading ||
			currentQuery.isLoading ||
			generationsQuery.isLoading,
		isError:
			settingsQuery.isError || currentQuery.isError || generationsQuery.isError,
		refetch: () => {
			void settingsQuery.refetch();
			void currentQuery.refetch();
			void generationsQuery.refetch();
		},
	};
};
