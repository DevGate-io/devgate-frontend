import type { FC } from 'react';
import type { AuditEventType } from '@/entities/audit-event';
import type { ServiceType } from '@/entities/service';
import type { TeamType } from '@/entities/team';
import { PageHeader } from '@/shared/ui/page-header';
import { HOME_LABELS } from '@/views/home/constants';
import { computeHomeData } from '@/views/home/lib/compute-home-data';
import { EnvironmentsPanel } from '@/views/home/ui/environments-panel';
import { KpiGrid } from '@/views/home/ui/kpi-grid';
import { TopServicesPanel } from '@/views/home/ui/top-services-panel';
import css from './index.module.css';

type HomeViewProps = {
	services: ServiceType[];
	events: AuditEventType[];
	teams: TeamType[];
};

export const HomeView: FC<HomeViewProps> = ({ services, events, teams }) => {
	const { kpis, topServices, environments } = computeHomeData(
		services,
		events,
		teams,
	);

	return (
		<div className={css.root}>
			<PageHeader
				withBackButton={false}
				title={HOME_LABELS.title}
				description={HOME_LABELS.subtitle}
			/>

			<KpiGrid kpis={kpis} />

			<div className={css.contentGrid}>
				<TopServicesPanel topServices={topServices} />
				<EnvironmentsPanel environments={environments} />
			</div>
		</div>
	);
};
