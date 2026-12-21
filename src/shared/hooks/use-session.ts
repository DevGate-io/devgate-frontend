'use client';

import { useEffect, useRef } from 'react';
import { useQuery } from 'react-query';
import type { User } from '@/entities/user';
import { AUTH_QUERY_KEYS } from '@/shared/api/auth/query-keys';
import { authRepository } from '@/shared/api/auth/repository';
import { pageConfig } from '@/shared/config/page.config';

const fetchSession = async (): Promise<User | null> => {
	try {
		return await authRepository.getCurrentUser();
	} catch {
		return null;
	}
};

export const useSession = () => {
	const query = useQuery<User | null>(
		[AUTH_QUERY_KEYS.CURRENT_USER],
		fetchSession,
		{
			refetchOnWindowFocus: false,
			retry: false,
		},
	);

	const wasAuthenticated = useRef(false);
	const hasTriedRefetch = useRef(false);

	useEffect(() => {
		if (query.data) {
			if (!wasAuthenticated.current) {
				wasAuthenticated.current = true;
			}
			hasTriedRefetch.current = false;
			return;
		}

		if (wasAuthenticated.current && !query.isLoading) {
			if (!hasTriedRefetch.current) {
				hasTriedRefetch.current = true;
				void query.refetch();
			} else {
				window.location.href = pageConfig.auth.login;
			}
		}
	}, [query]);

	return query;
};
