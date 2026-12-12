import type { SummarySourcesType } from '@/entities/summary';
import { SUMMARY_DETAIL_LABELS } from '@/views/summary-detail/constants';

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

export const getSummarySourcesView = (sources: SummarySourcesType) => {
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

	return {
		generationLabel: `${getGenerationLabel(sources)}${llm?.model ? ` · ${llm.model}` : ''}`,
		notesLabel:
			notes.length > 0 ? notes.join('; ') : SUMMARY_DETAIL_LABELS.noNotes,
		unmatchedLabel:
			unmatched.length > 0
				? unmatched.map((entry) => entry.repo ?? entry.service ?? '').join(', ')
				: SUMMARY_DETAIL_LABELS.noUnmatched,
		errors,
	};
};
