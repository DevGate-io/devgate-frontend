import { notFound } from 'next/navigation';
import { getProjectById } from '@/shared/api/projects/get-project-by-id.server';
import { getServices } from '@/shared/api/services/get-services.server';
import { getTeams } from '@/shared/api/teams/get-teams.server';
import { ProjectDetailView } from '@/views/project-detail';

type ProjectDetailPageProps = {
	params: Promise<{ id: string }>;
};

const ProjectDetailPage = async ({ params }: ProjectDetailPageProps) => {
	const { id } = await params;
	const project = await getProjectById(id);

	if (!project) {
		notFound();
	}

	const [services, teams] = await Promise.all([
		getServices({ projectId: project.id }),
		getTeams(),
	]);
	const team = teams.find((candidate) => candidate.id === project.teamId);

	return (
		<ProjectDetailView project={project} services={services} team={team} />
	);
};

export default ProjectDetailPage;
