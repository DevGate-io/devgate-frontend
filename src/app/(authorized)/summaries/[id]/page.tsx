import { notFound } from 'next/navigation';
import { getProjects } from '@/shared/api/projects/get-projects.server';
import { getServices } from '@/shared/api/services/get-services.server';
import { getSummaryById } from '@/shared/api/summaries/get-summary-by-id.server';
import { getTeams } from '@/shared/api/teams/get-teams.server';
import { buildTargetLabelMap } from '@/shared/lib/build-target-label-map';
import { getSummaryTargetLabel } from '@/shared/lib/get-summary-target-label';
import { SummaryDetailView } from '@/views/summary-detail';

type SummaryDetailPageProps = {
	params: Promise<{ id: string }>;
};

const SummaryDetailPage = async ({ params }: SummaryDetailPageProps) => {
	const { id } = await params;

	const [summary, services, teams, projects] = await Promise.all([
		getSummaryById(id),
		getServices(),
		getTeams(),
		getProjects(),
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
