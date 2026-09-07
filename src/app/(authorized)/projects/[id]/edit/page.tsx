import { notFound } from 'next/navigation';
import { getProjectById } from '@/shared/api/projects/get-project-by-id.server';
import { getTeams } from '@/shared/api/teams/get-teams.server';
import { EditProjectView } from '@/views/project-form/edit';

type EditProjectPageProps = {
	params: Promise<{ id: string }>;
};

const EditProjectPage = async ({ params }: EditProjectPageProps) => {
	const { id } = await params;
	const [project, teams] = await Promise.all([getProjectById(id), getTeams()]);

	if (!project) {
		notFound();
	}

	return <EditProjectView project={project} teams={teams} />;
};

export default EditProjectPage;
