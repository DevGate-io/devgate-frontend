'use client';

import { useQuery } from 'react-query';
import { Role } from '@/entities/user';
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
	const pushEventsQuery = useQuery(
		[README_QUERY_KEYS.PUSH_EVENTS],
		() => getReadmePushEvents(),
		{ enabled: isAdmin },
	);

	return {
		session,
		isAdmin,
		templates: templatesQuery.data ?? [],
		pushEvents: pushEventsQuery.data ?? [],
		isLoading: templatesQuery.isLoading || pushEventsQuery.isLoading,
		isError: templatesQuery.isError || pushEventsQuery.isError,
		refetch: () => {
			void templatesQuery.refetch();
			void pushEventsQuery.refetch();
		},
	};
};
