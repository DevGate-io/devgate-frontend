'use client';

import { useQuery } from 'react-query';
import { Role } from '@/entities/user';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { readmeRepository } from '@/shared/api/readme/repository';
import { useSession } from '@/shared/hooks/use-session';

export const useReadmeProviders = () => {
	const session = useSession();
	const isAdmin = session.data?.role === Role.ADMIN;

	const providersQuery = useQuery(
		[README_QUERY_KEYS.PROVIDERS, 'admin'],
		() => readmeRepository.getProviders(true),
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
