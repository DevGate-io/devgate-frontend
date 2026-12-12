'use client';

import type { FC } from 'react';
import type { ReadmeGenerationType } from '@/entities/readme';
import { formatDate } from '@/shared/lib/format-date';
import {
	README_DOCS_LABELS,
	README_SKIP_REASON_LABEL,
} from '@/views/service-detail/ui/docs-tab/constants';
import css from '../../index.module.css';

type GenerationNoticesProps = {
	generation: ReadmeGenerationType;
};

export const GenerationNotices: FC<GenerationNoticesProps> = ({
	generation,
}) => {
	return (
		<>
			{generation.error && <p className={css.error}>{generation.error}</p>}
			{generation.skipReason && (
				<p className={css.skip}>
					{README_SKIP_REASON_LABEL[generation.skipReason] ??
						generation.skipReason}
				</p>
			)}
			{generation.reviewStatus === 'superseded' && (
				<p className={css.skip}>{README_DOCS_LABELS.reviewSuperseded}</p>
			)}
			{generation.reviewComment && (
				<p className={css.reviewComment}>
					<strong>{README_DOCS_LABELS.reviewComment}:</strong>{' '}
					{generation.reviewComment}
				</p>
			)}
			{generation.reviewedBy && (
				<p className={css.metaText}>
					{README_DOCS_LABELS.reviewedBy}: {generation.reviewedBy}
					{generation.reviewedAt && ` · ${formatDate(generation.reviewedAt)}`}
				</p>
			)}
		</>
	);
};
