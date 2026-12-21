import { notFound } from 'next/navigation';
import { projectsServerRepository } from '@/shared/api/projects/repository.server';
import { servicesServerRepository } from '@/shared/api/services/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { getFeatureFlags } from '@/shared/config/feature-flags/get-feature-flags';
import { CreateSummaryView } from '@/views/summary-create';

const NewSummaryPage = async () => {
	if (!getFeatureFlags().dailySummary) {
		notFound();
	}

	const [services, teams, projects] = await Promise.all([
		servicesServerRepository.list(),
		teamsServerRepository.list(),
		projectsServerRepository.list(),
	]);

	return (
		<CreateSummaryView services={services} teams={teams} projects={projects} />
	);
};

export default NewSummaryPage;
