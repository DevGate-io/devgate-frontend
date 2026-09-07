import { notFound } from 'next/navigation';
import { getTeamById } from '@/shared/api/teams/get-team-by-id.server';
import { EditTeamView } from '@/views/team-form/edit';

type EditTeamPageProps = {
	params: Promise<{ id: string }>;
};

const EditTeamPage = async ({ params }: EditTeamPageProps) => {
	const { id } = await params;
	const team = await getTeamById(id);

	if (!team) {
		notFound();
	}

	return <EditTeamView team={team} />;
};

export default EditTeamPage;
