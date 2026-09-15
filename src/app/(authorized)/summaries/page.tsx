import { getProjects } from '@/shared/api/projects/get-projects.server';
import { getServices } from '@/shared/api/services/get-services.server';
import { getSummaries } from '@/shared/api/summaries/get-summaries.server';
import { getTeams } from '@/shared/api/teams/get-teams.server';
import { buildTargetLabelMap } from '@/shared/lib/build-target-label-map';
import { SummariesView } from '@/views/summaries';

const SummariesPage = async () => {
	const [summaries, services, teams, projects] = await Promise.all([
		getSummaries(),
		getServices(),
		getTeams(),
		getProjects(),
	]);

	return (
		<SummariesView
			summaries={summaries}
			targetLabelById={buildTargetLabelMap(services, teams, projects)}
		/>
	);
};

export default SummariesPage;
