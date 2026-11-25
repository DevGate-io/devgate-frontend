'use client';

import { useQuery } from 'react-query';
import { Role } from '@/entities/user';
import { getReadmeProviders } from '@/shared/api/readme/get-readme-providers';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { useSession } from '@/shared/hooks/use-session';

export const useReadmeProviders = () => {
	const session = useSession();
	const isAdmin = session.data?.role === Role.ADMIN;

	const providersQuery = useQuery(
		[README_QUERY_KEYS.PROVIDERS, 'admin'],
		() => getReadmeProviders(true),
		{ enabled: isAdmin },
	);

	return {
		session,
		isAdmin,
		providers: providersQuery.data ?? [],
		isLoading: providersQuery.isLoading,
		isError: providersQuery.isError,
		refetch: () => {
			void providersQuery.refetch();
		},
	};
};
