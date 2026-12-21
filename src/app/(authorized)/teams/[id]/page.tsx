import { notFound } from 'next/navigation';
import { getDepartmentOptions } from '@/entities/organization/lib/get-department-options';
import { organizationsServerRepository } from '@/shared/api/organizations/repository.server';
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

	const [ownedServices, organizations] = await Promise.all([
		servicesServerRepository.list({ ownerTeamId: team.id }),
		team.departmentId ? organizationsServerRepository.list() : [],
	]);
	const departmentName = getDepartmentOptions(organizations).find(
		({ value }) => value === team.departmentId,
	)?.label;

	return (
		<TeamDetailView
			team={team}
			ownedServices={ownedServices}
			departmentName={departmentName}
		/>
	);
};

export default TeamDetailPage;
