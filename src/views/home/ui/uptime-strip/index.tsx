import type { FC } from 'react';
import { UPTIME_LABELS } from '@/views/home/constants';
import type { UptimeStatusType } from '@/views/home/types';
import css from './index.module.css';

type UptimeStripProps = {
	ticks: UptimeStatusType[];
	withCaptions?: boolean;
};

/**
 * TODO(mock-data): renders the mocked availability history from
 * `buildMockUptime` (only the last tick is real) — no availability history API.
 * Decorative, hidden from assistive tech; the real status is in the row text.
 */
export const UptimeStrip: FC<UptimeStripProps> = ({
	ticks,
	withCaptions = false,
}) => {
	return (
		<>
			<ol className={css.ticks} aria-hidden='true'>
				{ticks.map((status, index) => (
					<li key={index} className={css.tick} data-status={status} />
				))}
			</ol>
			{withCaptions && (
				<p className={css.captions} aria-hidden='true'>
					<span>{UPTIME_LABELS.from}</span>
					<span>{UPTIME_LABELS.to}</span>
				</p>
			)}
		</>
	);
};
