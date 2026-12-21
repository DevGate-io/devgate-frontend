import { projectsServerRepository } from '@/shared/api/projects/repository.server';
import { servicesServerRepository } from '@/shared/api/services/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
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
		projectsServerRepository.list({ search: params.q, teamId: params.team }),
		teamsServerRepository.list(),
		servicesServerRepository.list(),
	]);

	return <ProjectsView projects={projects} teams={teams} services={services} />;
};

export default ProjectsPage;
