import type { FC } from 'react';
import type { ServiceType } from '@/entities/service';
import type { TeamType } from '@/entities/team';
import { computeHealthSummary } from '@/shared/lib/compute-health-summary';
import { HealthSummaryPanel } from '@/shared/ui/health-summary-panel';
import { TEAM_DETAIL_LABELS } from '@/views/team-detail/constants';
import { MembersList } from '@/views/team-detail/ui/members-list';
import { OwnedServicesList } from '@/views/team-detail/ui/owned-services-list';
import { TeamHeaderSection } from '@/views/team-detail/ui/team-header-section';
import css from './index.module.css';

type TeamDetailViewProps = {
	team: TeamType;
	ownedServices: ServiceType[];
	departmentName?: string;
};

export const TeamDetailView: FC<TeamDetailViewProps> = ({
	team,
	ownedServices,
	departmentName,
}) => {
	const summary = computeHealthSummary(ownedServices);

	return (
		<div className={css.root}>
			<TeamHeaderSection team={team} departmentName={departmentName} />
			<HealthSummaryPanel
				summary={summary}
				emptyLabel={TEAM_DETAIL_LABELS.healthEmpty}
			/>
			<div className={css.grid}>
				<MembersList teamId={team.id} members={team.members} />
				<OwnedServicesList services={ownedServices} />
			</div>
		</div>
	);
};
