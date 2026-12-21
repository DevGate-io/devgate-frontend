import { auditServerRepository } from '@/shared/api/audit/repository.server';
import { servicesServerRepository } from '@/shared/api/services/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { HomeView } from '@/views/home';
import { parseHomePeriod } from '@/views/home/lib/parse-home-period';

type HomeSearchParamsType = {
	period?: string | string[];
};

type HomePageProps = {
	searchParams: Promise<HomeSearchParamsType>;
};

const HomePage = async ({ searchParams }: HomePageProps) => {
	const [params, services, events, teams] = await Promise.all([
		searchParams,
		servicesServerRepository.list(),
		auditServerRepository.list(),
		teamsServerRepository.list(),
	]);

	return (
		<HomeView
			services={services}
			events={events}
			teams={teams}
			period={parseHomePeriod(params.period)}
		/>
	);
};

export default HomePage;
