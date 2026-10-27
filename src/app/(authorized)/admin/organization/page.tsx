import { getOrganizations } from '@/shared/api/organizations/get-organizations.server';
import { AdminOrganizationView } from '@/views/admin-organization';

const AdminOrganizationPage = async () => {
	const organizations = await getOrganizations();

	return <AdminOrganizationView organizations={organizations} />;
};

export default AdminOrganizationPage;
