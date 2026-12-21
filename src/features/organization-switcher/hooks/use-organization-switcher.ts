'use client';

import { useQuery } from 'react-query';
import type { OrganizationType } from '@/entities/organization';
import { getSelectedOrganization } from '@/entities/organization/lib/get-selected-organization';
import { Role } from '@/entities/user';
import { ORGANIZATION_QUERY_KEYS } from '@/shared/api/organizations/query-keys';
import { organizationsRepository } from '@/shared/api/organizations/repository';
import { useCurrentUser } from '@/shared/config/app-providers/auth-provider';
import { useHydrated } from '@/shared/hooks/use-hydrated';
import { useOrganizationStore } from '@/shared/stores/use-organization-store';

export const useOrganizationSwitcher = () => {
	const { user } = useCurrentUser();
	const hydrated = useHydrated();
	const selectedOrganizationId = useOrganizationStore(
		(state) => state.selectedOrganizationId,
	);
	const selectOrganization = useOrganizationStore(
		(state) => state.selectOrganization,
	);

	const { data, isError } = useQuery<OrganizationType[]>(
		[ORGANIZATION_QUERY_KEYS.LIST],
		organizationsRepository.list,
		{ refetchOnWindowFocus: false },
	);

	const organizations = data ?? [];
	// The persisted selection is only known after hydration — until then the
	// trigger shows a neutral placeholder to avoid an SSR mismatch.
	const selected = hydrated
		? getSelectedOrganization(organizations, selectedOrganizationId)
		: null;

	return {
		organizations,
		selected,
		handlers: {
			handleSelect: (id: string) => selectOrganization(id),
		},
		state: {
			isAdmin: user?.role === Role.ADMIN,
			isLoaded: data !== undefined,
			isError,
		},
	};
};
