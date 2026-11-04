'use client';

import { useQuery } from 'react-query';
import { Role } from '@/entities/user';
import { getReadmeProviders } from '@/shared/api/readme/get-readme-providers';
import { getReadmePushEvents } from '@/shared/api/readme/get-readme-push-events';
import { getReadmeTemplates } from '@/shared/api/readme/get-readme-templates';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { useSession } from '@/shared/hooks/use-session';

export const useReadmeAdmin = () => {
	const session = useSession();
	const isAdmin = session.data?.role === Role.ADMIN;

	const templatesQuery = useQuery(
		[README_QUERY_KEYS.TEMPLATES, 'admin'],
		() => getReadmeTemplates(true),
		{ enabled: isAdmin },
	);
	const providersQuery = useQuery(
		[README_QUERY_KEYS.PROVIDERS, 'admin'],
		() => getReadmeProviders(true),
		{ enabled: isAdmin },
	);
	const pushEventsQuery = useQuery(
		[README_QUERY_KEYS.PUSH_EVENTS],
		() => getReadmePushEvents(),
		{ enabled: isAdmin },
	);

	return {
		session,
		isAdmin,
		templates: templatesQuery.data ?? [],
		providers: providersQuery.data ?? [],
		pushEvents: pushEventsQuery.data ?? [],
		isLoading:
			templatesQuery.isLoading ||
			providersQuery.isLoading ||
			pushEventsQuery.isLoading,
		isError:
			templatesQuery.isError ||
			providersQuery.isError ||
			pushEventsQuery.isError,
		refetch: () => {
			void templatesQuery.refetch();
			void providersQuery.refetch();
			void pushEventsQuery.refetch();
		},
	};
};
