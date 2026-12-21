import { notFound } from 'next/navigation';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { EditTeamView } from '@/views/team-form/edit';

type EditTeamPageProps = {
	params: Promise<{ id: string }>;
};

const EditTeamPage = async ({ params }: EditTeamPageProps) => {
	const { id } = await params;
	const team = await teamsServerRepository.getById(id);

	if (!team) {
		notFound();
	}

	return <EditTeamView team={team} />;
};

export default EditTeamPage;
