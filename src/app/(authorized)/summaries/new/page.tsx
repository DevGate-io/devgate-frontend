import { notFound } from 'next/navigation';
import { getProjects } from '@/shared/api/projects/get-projects.server';
import { getServices } from '@/shared/api/services/get-services.server';
import { getTeams } from '@/shared/api/teams/get-teams.server';
import { getFeatureFlags } from '@/shared/config/feature-flags/get-feature-flags';
import { CreateSummaryView } from '@/views/summary-create';

const NewSummaryPage = async () => {
	if (!getFeatureFlags().dailySummary) {
		notFound();
	}

	const [services, teams, projects] = await Promise.all([
		getServices(),
		getTeams(),
		getProjects(),
	]);

	return (
		<CreateSummaryView services={services} teams={teams} projects={projects} />
	);
};

export default NewSummaryPage;
