import { integrationsServerRepository } from '@/shared/api/integrations/repository.server';
import { AdminIntegrationsView } from '@/views/admin-integrations';

const AdminIntegrationsPage = async () => {
	const integrations = await integrationsServerRepository.list();

	return <AdminIntegrationsView integrations={integrations} />;
};

export default AdminIntegrationsPage;
