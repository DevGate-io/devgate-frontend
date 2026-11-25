import type { Icon } from '@phosphor-icons/react';
import {
	ArrowDownRightIcon,
	ArrowUpRightIcon,
	CubeIcon,
	GitBranchIcon,
	RocketLaunchIcon,
	WarningIcon,
} from '@phosphor-icons/react/ssr';
import clsx from 'clsx';
import type { FC } from 'react';
import type {
	HomeKpiType,
	KpiDeltaDirectionType,
	KpiIconType,
} from '@/views/home/types';
import { Sparkline } from '@/views/home/ui/sparkline';
import css from './index.module.css';

// Server component: icons come from the `/ssr` entry (the default one uses React context).
const KPI_ICONS: Record<KpiIconType, Icon> = {
	cube: CubeIcon,
	gitBranch: GitBranchIcon,
	warning: WarningIcon,
	rocketLaunch: RocketLaunchIcon,
};

const DELTA_ICONS: Record<KpiDeltaDirectionType, Icon> = {
	up: ArrowUpRightIcon,
	down: ArrowDownRightIcon,
};

const KPI_ICON_SIZE = 18;
const DELTA_ICON_SIZE = 13;

type KpiCardProps = {
	kpi: HomeKpiType;
};

export const KpiCard: FC<KpiCardProps> = ({ kpi }) => {
	const KpiIcon = KPI_ICONS[kpi.icon];
	const DeltaIcon = kpi.direction ? DELTA_ICONS[kpi.direction] : null;

	return (
		<div className={css.root} data-tone={kpi.tone}>
			<dt className={css.head}>
				<span className={css.chip} aria-hidden='true'>
					<KpiIcon size={KPI_ICON_SIZE} weight='light' />
				</span>
				{kpi.label}
			</dt>
			<dd className={css.value}>{kpi.value}</dd>
			<dd className={css.foot}>
				<span
					className={clsx(
						css.delta,
						kpi.positive ? css.deltaPositive : css.deltaNegative,
					)}
				>
					{DeltaIcon && (
						<DeltaIcon
							size={DELTA_ICON_SIZE}
							weight='bold'
							aria-hidden='true'
						/>
					)}
					{kpi.delta}
				</span>
				<Sparkline className={css.spark} points={kpi.trend} />
			</dd>
		</div>
	);
};
