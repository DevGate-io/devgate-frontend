import { getProjects } from '@/shared/api/projects/get-projects.server';
import { getServices } from '@/shared/api/services/get-services.server';
import { getTeams } from '@/shared/api/teams/get-teams.server';
import { ProjectsView } from '@/views/projects';

type ProjectsSearchParamsType = {
	q?: string;
	team?: string;
};

type ProjectsPageProps = {
	searchParams: Promise<ProjectsSearchParamsType>;
};

const ProjectsPage = async ({ searchParams }: ProjectsPageProps) => {
	const params = await searchParams;
	const [projects, teams, services] = await Promise.all([
		getProjects({ search: params.q, teamId: params.team }),
		getTeams(),
		getServices(),
	]);

	return <ProjectsView projects={projects} teams={teams} services={services} />;
};

export default ProjectsPage;
