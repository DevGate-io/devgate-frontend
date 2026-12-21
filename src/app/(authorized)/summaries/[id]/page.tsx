import { notFound } from 'next/navigation';
import { projectsServerRepository } from '@/shared/api/projects/repository.server';
import { servicesServerRepository } from '@/shared/api/services/repository.server';
import { summariesServerRepository } from '@/shared/api/summaries/repository.server';
import { teamsServerRepository } from '@/shared/api/teams/repository.server';
import { getFeatureFlags } from '@/shared/config/feature-flags/get-feature-flags';
import { buildTargetLabelMap } from '@/shared/lib/build-target-label-map';
import { getSummaryTargetLabel } from '@/shared/lib/get-summary-target-label';
import { SummaryDetailView } from '@/views/summary-detail';

type SummaryDetailPageProps = {
	params: Promise<{ id: string }>;
};

const SummaryDetailPage = async ({ params }: SummaryDetailPageProps) => {
	if (!getFeatureFlags().dailySummary) {
		notFound();
	}

	const { id } = await params;

	const [summary, services, teams, projects] = await Promise.all([
		summariesServerRepository.getById(id),
		servicesServerRepository.list(),
		teamsServerRepository.list(),
		projectsServerRepository.list(),
	]);

	if (!summary) {
		notFound();
	}

	return (
		<SummaryDetailView
			summary={summary}
			targetLabel={getSummaryTargetLabel(
				summary.targetType,
				summary.targetId,
				buildTargetLabelMap(services, teams, projects),
			)}
		/>
	);
};

export default SummaryDetailPage;
