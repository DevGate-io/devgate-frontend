import { notFound } from 'next/navigation';
import { projectsServerRepository } from '@/shared/api/projects/repository.server';
import { servicesServerRepository } from '@/shared/api/services/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { EditServiceView } from '@/views/service-form/edit';

type EditServicePageProps = {
	params: Promise<{ id: string }>;
};

const EditServicePage = async ({ params }: EditServicePageProps) => {
	const { id } = await params;
	const [service, teams, projects] = await Promise.all([
		servicesServerRepository.getById(id),
		teamsServerRepository.list(),
		projectsServerRepository.list(),
	]);

	if (!service) {
		notFound();
	}

	return (
		<EditServiceView service={service} teams={teams} projects={projects} />
	);
};

export default EditServicePage;
