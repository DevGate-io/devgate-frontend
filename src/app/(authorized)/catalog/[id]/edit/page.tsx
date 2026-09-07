import { notFound } from 'next/navigation';
import { getProjects } from '@/shared/api/projects/get-projects.server';
import { getServiceById } from '@/shared/api/services/get-service-by-id.server';
import { getTeams } from '@/shared/api/teams/get-teams.server';
import { EditServiceView } from '@/views/service-form/edit';

type EditServicePageProps = {
	params: Promise<{ id: string }>;
};

const EditServicePage = async ({ params }: EditServicePageProps) => {
	const { id } = await params;
	const [service, teams, projects] = await Promise.all([
		getServiceById(id),
		getTeams(),
		getProjects(),
	]);

	if (!service) {
		notFound();
	}

	return (
		<EditServiceView service={service} teams={teams} projects={projects} />
	);
};

export default EditServicePage;
