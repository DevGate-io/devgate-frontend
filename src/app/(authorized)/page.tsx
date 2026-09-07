import { getAuditEvents } from '@/shared/api/audit/get-audit-events.server';
import { getServices } from '@/shared/api/services/get-services.server';
import { getTeams } from '@/shared/api/teams/get-teams.server';
import { HomeView } from '@/views/home';

const HomePage = async () => {
	const [services, events, teams] = await Promise.all([
		getServices(),
		getAuditEvents(),
		getTeams(),
	]);

	return <HomeView services={services} events={events} teams={teams} />;
};

export default HomePage;
