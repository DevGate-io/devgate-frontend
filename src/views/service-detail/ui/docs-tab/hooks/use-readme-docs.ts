'use client';

import { useQuery } from 'react-query';
import { Role } from '@/entities/user';
import { INTEGRATION_QUERY_KEYS } from '@/shared/api/integrations/query-keys';
import { integrationsRepository } from '@/shared/api/integrations/repository';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { readmeRepository } from '@/shared/api/readme/repository';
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
			const page = await readmeRepository.getGenerations(serviceId, {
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
		() => readmeRepository.getSettings(serviceId),
		{ refetchInterval: hasActiveGeneration ? 4000 : false },
	);
	const currentQuery = useQuery(
		[README_QUERY_KEYS.CURRENT, serviceId],
		() => readmeRepository.getCurrent(serviceId),
		{ refetchInterval: hasActiveGeneration ? 4000 : false },
	);
	const templatesQuery = useQuery([README_QUERY_KEYS.TEMPLATES], () =>
		readmeRepository.getTemplates(),
	);
	const providersQuery = useQuery(
		[README_QUERY_KEYS.PROVIDERS],
		() => readmeRepository.getProviders(),
		{ enabled: isAdmin },
	);
	const integrationsQuery = useQuery(
		INTEGRATION_QUERY_KEYS.LIST,
		integrationsRepository.list,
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
