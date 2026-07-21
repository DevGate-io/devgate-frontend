import type { FC } from 'react';
import { HOME_LABELS } from '@/views/home/constants';
import type { HomeKpiType } from '@/views/home/types';
import { KpiCard } from '@/views/home/ui/kpi-card';
import css from './index.module.css';

type KpiGridProps = {
	kpis: HomeKpiType[];
};

export const KpiGrid: FC<KpiGridProps> = ({ kpis }) => {
	return (
		<dl className={css.kpiGrid} aria-label={HOME_LABELS.kpiSectionLabel}>
			{kpis.map((kpi) => (
				<KpiCard
					key={kpi.id}
					label={kpi.label}
					value={kpi.value}
					delta={kpi.delta}
					positive={kpi.positive}
					tone={kpi.tone}
				/>
			))}
		</dl>
	);
};
