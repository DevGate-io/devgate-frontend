'use client';

import type { OrganizationType } from '@/entities/organization';
import { getSelectedOrganization } from '@/entities/organization/lib/get-selected-organization';
import { useHydrated } from '@/shared/hooks/use-hydrated';
import { useOrganizationStore } from '@/shared/stores/use-organization-store';

// The selection is persisted in localStorage, so it is only known after
// hydration; until then `isReady` is false and the view renders no content.
export const useSelectedOrganization = (organizations: OrganizationType[]) => {
	const hydrated = useHydrated();
	const selectedOrganizationId = useOrganizationStore(
		(state) => state.selectedOrganizationId,
	);

	return {
		organization: getSelectedOrganization(
			organizations,
			selectedOrganizationId,
		),
		isReady: hydrated,
	};
};
