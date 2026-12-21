import { projectsServerRepository } from '@/shared/api/projects/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { CreateServiceView } from '@/views/service-form';

const CatalogNewPage = async () => {
	const [teams, projects] = await Promise.all([
		teamsServerRepository.list(),
		projectsServerRepository.list(),
	]);

	return <CreateServiceView teams={teams} projects={projects} />;
};

export default CatalogNewPage;
