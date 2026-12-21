import { notFound } from 'next/navigation';
import { projectsServerRepository } from '@/shared/api/projects/repository.server';
import { servicesServerRepository } from '@/shared/api/services/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { ProjectDetailView } from '@/views/project-detail';

type ProjectDetailPageProps = {
	params: Promise<{ id: string }>;
};

const ProjectDetailPage = async ({ params }: ProjectDetailPageProps) => {
	const { id } = await params;
	const project = await projectsServerRepository.getById(id);

	if (!project) {
		notFound();
	}

	const [services, teams] = await Promise.all([
		servicesServerRepository.list({ projectId: project.id }),
		teamsServerRepository.list(),
	]);
	const team = teams.find((candidate) => candidate.id === project.teamId);

	return (
		<ProjectDetailView project={project} services={services} team={team} />
	);
};

export default ProjectDetailPage;
