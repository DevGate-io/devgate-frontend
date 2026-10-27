import { getOrganizations } from '@/shared/api/organizations/get-organizations.server';
import { AdminOrganizationView } from '@/views/admin-organization';

const AdminOrganizationPage = async () => {
	const organizations = await getOrganizations();

	// MVP is single-tenant: the platform has at most one organization.
	return <AdminOrganizationView organization={organizations[0] ?? null} />;
};

export default AdminOrganizationPage;
