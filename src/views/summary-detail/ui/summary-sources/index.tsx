import type { FC } from 'react';
import type { SummarySourcesType } from '@/entities/summary';
import { SUMMARY_DETAIL_LABELS } from '@/views/summary-detail/constants';
import css from './index.module.css';

type SummarySourcesProps = {
	sources: SummarySourcesType | null;
};

const getGenerationLabel = (sources: SummarySourcesType): string => {
	const llm = sources.llm;
	if (llm === undefined || !llm.used) {
		return SUMMARY_DETAIL_LABELS.generationFallback;
	}
	if (llm.cached) {
		return SUMMARY_DETAIL_LABELS.generationCache;
	}
	return SUMMARY_DETAIL_LABELS.generationLlm;
};

export const SummarySources: FC<SummarySourcesProps> = ({ sources }) => {
	if (!sources) {
		return null;
	}

	const llm = sources.llm;
	const notes = sources.notes ?? [];
	const unmatched = sources.integrationsUnmatched ?? [];
	const errors: string[] = [];

	if (sources.error) {
		errors.push(sources.error);
	}

	if (llm?.error) {
		errors.push(llm.error);
	}

	return (
		<section
			className={css.root}
			aria-label={SUMMARY_DETAIL_LABELS.sourcesTitle}
		>
			<h2 className={css.title}>{SUMMARY_DETAIL_LABELS.sourcesTitle}</h2>

			<dl className={css.list}>
				<div className={css.item}>
					<dt className={css.label}>{SUMMARY_DETAIL_LABELS.generation}</dt>
					<dd className={css.value}>
						{getGenerationLabel(sources)}
						{llm?.model ? ` · ${llm.model}` : ''}
					</dd>
				</div>

				<div className={css.item}>
					<dt className={css.label}>{SUMMARY_DETAIL_LABELS.notes}</dt>
					<dd className={css.value}>
						{notes.length > 0
							? notes.join('; ')
							: SUMMARY_DETAIL_LABELS.noNotes}
					</dd>
				</div>

				<div className={css.item}>
					<dt className={css.label}>{SUMMARY_DETAIL_LABELS.unmatched}</dt>
					<dd className={css.value}>
						{unmatched.length > 0
							? unmatched
									.map((entry) => entry.repo ?? entry.service ?? '')
									.join(', ')
							: SUMMARY_DETAIL_LABELS.noUnmatched}
					</dd>
				</div>
			</dl>

			{errors.length > 0 && (
				<ul className={css.errors}>
					{errors.map((error) => (
						<li key={error} className={css.error}>
							{error}
						</li>
					))}
				</ul>
			)}
		</section>
	);
};
