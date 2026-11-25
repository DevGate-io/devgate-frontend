import Link from 'next/link';
import type { FC } from 'react';
import { HOME_LABELS, HOME_PERIODS } from '@/views/home/constants';
import { getHomePeriodHref } from '@/views/home/lib/get-home-period-href';
import type { HomePeriodIdType } from '@/views/home/types';
import css from './index.module.css';

type PeriodSwitchProps = {
	activePeriodId: HomePeriodIdType;
};

export const PeriodSwitch: FC<PeriodSwitchProps> = ({ activePeriodId }) => {
	return (
		<nav className={css.root} aria-label={HOME_LABELS.periodSwitchLabel}>
			<ul className={css.list}>
				{Object.values(HOME_PERIODS).map((period) => (
					<li key={period.id}>
						<Link
							className={css.item}
							href={getHomePeriodHref(period.id)}
							scroll={false}
							aria-current={period.id === activePeriodId ? 'page' : undefined}
						>
							{period.label}
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
};
