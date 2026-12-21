'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useQuery } from 'react-query';
import { Role } from '@/entities/user';
import { ORGANIZATION_QUERY_KEYS } from '@/shared/api/organizations/query-keys';
import { organizationsRepository } from '@/shared/api/organizations/repository';
import { useCurrentUser } from '@/shared/config/app-providers/auth-provider';
import { pageConfig } from '@/shared/config/page.config';

// Only an ADMIN can create the organization, so only an ADMIN is sent to setup.
// Redirect happens strictly on a successful empty list — a failed request
// (backend down) must not lock the admin out of the platform.
export const useOrganizationSetupGate = () => {
	const router = useRouter();
	const { user } = useCurrentUser();
	const isAdmin = user?.role === Role.ADMIN;

	const { data: organizations } = useQuery(
		[ORGANIZATION_QUERY_KEYS.LIST],
		organizationsRepository.list,
		{ enabled: isAdmin },
	);

	const isSetupRequired = isAdmin && organizations?.length === 0;

	useEffect(() => {
		if (isSetupRequired) {
			router.replace(pageConfig.onboarding.organization);
		}
	}, [isSetupRequired, router]);
};
