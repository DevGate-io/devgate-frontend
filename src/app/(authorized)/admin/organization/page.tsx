import { organizationsServerRepository } from '@/shared/api/organizations/repository.server';
import { AdminOrganizationView } from '@/views/admin-organization';

const AdminOrganizationPage = async () => {
	const organizations = await organizationsServerRepository.list();

	return <AdminOrganizationView organizations={organizations} />;
};

export default AdminOrganizationPage;
