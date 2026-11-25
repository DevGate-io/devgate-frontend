import type { FC } from 'react';
import type { AuditEventType } from '@/entities/audit-event';
import type { ServiceType } from '@/entities/service';
import type { TeamType } from '@/entities/team';
import { PageHeader } from '@/shared/ui/page-header';
import { HOME_LABELS } from '@/views/home/constants';
import { computeHomeData } from '@/views/home/lib/compute-home-data';
import type { HomePeriodType } from '@/views/home/types';
import { EnvironmentsPanel } from '@/views/home/ui/environments-panel';
import { KpiGrid } from '@/views/home/ui/kpi-grid';
import { PeriodSwitch } from '@/views/home/ui/period-switch';
import { TopServicesPanel } from '@/views/home/ui/top-services-panel';
import css from './index.module.css';

type HomeViewProps = {
	services: ServiceType[];
	events: AuditEventType[];
	teams: TeamType[];
	period: HomePeriodType;
};

export const HomeView: FC<HomeViewProps> = ({
	services,
	events,
	teams,
	period,
}) => {
	const { kpis, topServices, environments } = computeHomeData(
		services,
		events,
		teams,
		period,
	);

	return (
		<div className={css.root}>
			<PageHeader
				withBackButton={false}
				title={HOME_LABELS.title}
				description={HOME_LABELS.subtitle(period.label)}
				actions={<PeriodSwitch activePeriodId={period.id} />}
			/>

			<KpiGrid kpis={kpis} />

			<div className={css.contentGrid}>
				<TopServicesPanel
					topServices={topServices}
					periodLabel={period.label}
				/>
				<EnvironmentsPanel environments={environments} />
			</div>
		</div>
	);
};
