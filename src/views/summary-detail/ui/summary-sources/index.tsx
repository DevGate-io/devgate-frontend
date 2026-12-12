import type { FC } from 'react';
import type { SummarySourcesType } from '@/entities/summary';
import { SUMMARY_DETAIL_LABELS } from '@/views/summary-detail/constants';
import { getSummarySourcesView } from '@/views/summary-detail/lib/get-summary-sources-view';
import css from './index.module.css';

type SummarySourcesProps = {
	sources: SummarySourcesType | null;
};

export const SummarySources: FC<SummarySourcesProps> = ({ sources }) => {
	if (!sources) {
		return null;
	}

	const view = getSummarySourcesView(sources);

	return (
		<section
			className={css.root}
			aria-label={SUMMARY_DETAIL_LABELS.sourcesTitle}
		>
			<h2 className={css.title}>{SUMMARY_DETAIL_LABELS.sourcesTitle}</h2>

			<dl className={css.list}>
				<div className={css.item}>
					<dt className={css.label}>{SUMMARY_DETAIL_LABELS.generation}</dt>
					<dd className={css.value}>{view.generationLabel}</dd>
				</div>

				<div className={css.item}>
					<dt className={css.label}>{SUMMARY_DETAIL_LABELS.notes}</dt>
					<dd className={css.value}>{view.notesLabel}</dd>
				</div>

				<div className={css.item}>
					<dt className={css.label}>{SUMMARY_DETAIL_LABELS.unmatched}</dt>
					<dd className={css.value}>{view.unmatchedLabel}</dd>
				</div>
			</dl>

			{view.errors.length > 0 && (
				<ul className={css.errors}>
					{view.errors.map((error) => (
						<li key={error} className={css.error}>
							{error}
						</li>
					))}
				</ul>
			)}
		</section>
	);
};
