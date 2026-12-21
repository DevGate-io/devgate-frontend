import { notFound } from 'next/navigation';
import { servicesServerRepository } from '@/shared/api/services/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { TeamDetailView } from '@/views/team-detail';

type TeamDetailPageProps = {
	params: Promise<{ id: string }>;
};

const TeamDetailPage = async ({ params }: TeamDetailPageProps) => {
	const { id } = await params;
	const team = await teamsServerRepository.getById(id);

	if (!team) {
		notFound();
	}

	const ownedServices = await servicesServerRepository.list({
		ownerTeamId: team.id,
	});

	return <TeamDetailView team={team} ownedServices={ownedServices} />;
};

export default TeamDetailPage;
