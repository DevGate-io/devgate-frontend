import type { FC } from 'react';
import type { HealthSummaryType } from '@/shared/lib/compute-health-summary';
import { EmptyState } from '@/shared/ui/empty-state';
import {
	HEALTH_ORDER,
	HEALTH_SUMMARY_PANEL_LABELS,
	HEALTH_TILE_LABEL,
} from '@/shared/ui/health-summary-panel/constants';
import css from './index.module.css';
import { buildHealthSegments } from './lib';

type HealthSummaryPanelProps = {
	summary: HealthSummaryType;
	title?: string;
	emptyLabel?: string;
};

export const HealthSummaryPanel: FC<HealthSummaryPanelProps> = ({
	summary,
	title = HEALTH_SUMMARY_PANEL_LABELS.title,
	emptyLabel = HEALTH_SUMMARY_PANEL_LABELS.empty,
}) => {
	if (summary.total === 0) {
		return (
			<section className={css.root}>
				<h2 className={css.title}>{title}</h2>
				<EmptyState variant='inline' title={emptyLabel} />
			</section>
		);
	}

	const segments = buildHealthSegments(summary);

	return (
		<section className={css.root}>
			<h2 className={css.title}>{title}</h2>

			<div className={css.bar} aria-hidden='true'>
				{segments.map(({ health, widthPercent }) => (
					<span
						key={health}
						className={css.barSegment}
						data-health={health}
						style={{ inlineSize: `${widthPercent}%` }}
					/>
				))}
			</div>

			<dl className={css.tiles}>
				{HEALTH_ORDER.map((health) => (
					<div key={health} className={css.tile} data-health={health}>
						<dt className={css.tileLabel}>{HEALTH_TILE_LABEL[health]}</dt>
						<dd className={css.tileValue}>{summary.counts[health]}</dd>
					</div>
				))}
			</dl>
		</section>
	);
};
