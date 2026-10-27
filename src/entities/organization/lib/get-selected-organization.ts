import type { OrganizationType } from '@/entities/organization';

// Falls back to the first organization when nothing is selected yet or the
// stored selection no longer exists (e.g. the organization was removed).
export const getSelectedOrganization = (
	organizations: OrganizationType[],
	selectedId: string | null,
): OrganizationType | null =>
	organizations.find((organization) => organization.id === selectedId) ??
	organizations[0] ??
	null;
