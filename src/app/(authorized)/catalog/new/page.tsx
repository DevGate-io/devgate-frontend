import { getProjects } from '@/shared/api/projects/get-projects.server';
import { getTeams } from '@/shared/api/teams/get-teams.server';
import { CreateServiceView } from '@/views/service-form';

const CatalogNewPage = async () => {
	const [teams, projects] = await Promise.all([getTeams(), getProjects()]);

	return <CreateServiceView teams={teams} projects={projects} />;
};

export default CatalogNewPage;
