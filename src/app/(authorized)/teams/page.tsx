import { servicesServerRepository } from '@/shared/api/services/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { TeamsView } from '@/views/teams';

type TeamsSearchParamsType = {
	q?: string;
};

type TeamsPageProps = {
	searchParams: Promise<TeamsSearchParamsType>;
};

const TeamsPage = async ({ searchParams }: TeamsPageProps) => {
	const params = await searchParams;
	const [teams, services] = await Promise.all([
		teamsServerRepository.list({ search: params.q }),
		servicesServerRepository.list(),
	]);

	return <TeamsView teams={teams} services={services} />;
};

export default TeamsPage;
