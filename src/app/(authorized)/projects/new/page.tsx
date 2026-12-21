import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { CreateProjectView } from '@/views/project-form';

const ProjectsNewPage = async () => {
	const teams = await teamsServerRepository.list();

	return <CreateProjectView teams={teams} />;
};

export default ProjectsNewPage;
