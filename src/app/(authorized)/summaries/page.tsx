import { notFound } from 'next/navigation';
import { projectsServerRepository } from '@/shared/api/projects/repository.server';
import { servicesServerRepository } from '@/shared/api/services/repository.server';
import { summariesServerRepository } from '@/shared/api/summaries/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { getFeatureFlags } from '@/shared/config/feature-flags/get-feature-flags';
import { buildTargetLabelMap } from '@/shared/lib/build-target-label-map';
import { SummariesView } from '@/views/summaries';

const SummariesPage = async () => {
	if (!getFeatureFlags().dailySummary) {
		notFound();
	}

	const [summaries, services, teams, projects] = await Promise.all([
		summariesServerRepository.list(),
		servicesServerRepository.list(),
		teamsServerRepository.list(),
		projectsServerRepository.list(),
	]);

	return (
		<SummariesView
			summaries={summaries}
			targetLabelById={buildTargetLabelMap(services, teams, projects)}
		/>
	);
};

export default SummariesPage;
