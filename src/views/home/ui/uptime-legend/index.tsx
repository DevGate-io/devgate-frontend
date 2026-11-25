import type { FC } from 'react';
import { UPTIME_LEGEND } from '@/views/home/constants';
import css from './index.module.css';

// Explains the decorative (aria-hidden) uptime strips, so it is hidden too.
export const UptimeLegend: FC = () => {
	return (
		<ul className={css.root} aria-hidden='true'>
			{UPTIME_LEGEND.map((item) => (
				<li key={item.status} className={css.item}>
					<span className={css.swatch} data-status={item.status} />
					{item.label}
				</li>
			))}
		</ul>
	);
};
