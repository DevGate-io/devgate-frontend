import { getTeams } from '@/shared/api/teams/get-teams.server';
import { CreateProjectView } from '@/views/project-form';

const ProjectsNewPage = async () => {
	const teams = await getTeams();

	return <CreateProjectView teams={teams} />;
};

export default ProjectsNewPage;
