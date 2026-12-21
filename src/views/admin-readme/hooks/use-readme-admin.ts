'use client';

import { useQuery } from 'react-query';
import { Role } from '@/entities/user';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { readmeRepository } from '@/shared/api/readme/repository';
import { useSession } from '@/shared/hooks/use-session';

export const useReadmeAdmin = () => {
	const session = useSession();
	const isAdmin = session.data?.role === Role.ADMIN;

	const templatesQuery = useQuery(
		[README_QUERY_KEYS.TEMPLATES, 'admin'],
		() => readmeRepository.getTemplates(true),
		{ enabled: isAdmin },
	);
	const pushEventsQuery = useQuery(
		[README_QUERY_KEYS.PUSH_EVENTS],
		() => readmeRepository.getPushEvents(),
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
