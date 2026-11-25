import { getAuditEvents } from '@/shared/api/audit/get-audit-events.server';
import { getServices } from '@/shared/api/services/get-services.server';
import { getTeams } from '@/shared/api/teams/get-teams.server';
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
		getServices(),
		getAuditEvents(),
		getTeams(),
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
