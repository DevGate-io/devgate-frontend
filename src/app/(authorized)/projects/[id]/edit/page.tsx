import { notFound } from 'next/navigation';
import { projectsServerRepository } from '@/shared/api/projects/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { EditProjectView } from '@/views/project-form/edit';

type EditProjectPageProps = {
	params: Promise<{ id: string }>;
};

const EditProjectPage = async ({ params }: EditProjectPageProps) => {
	const { id } = await params;
	const [project, teams] = await Promise.all([
		projectsServerRepository.getById(id),
		teamsServerRepository.list(),
	]);

	if (!project) {
		notFound();
	}

	return <EditProjectView project={project} teams={teams} />;
};

export default EditProjectPage;
