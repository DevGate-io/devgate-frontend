'use client';

import { Badge, Button } from '@mantine/core';
import type { FC } from 'react';
import type { SummaryType } from '@/entities/summary';
import {
	SUMMARY_STATUS_COLOR,
	SUMMARY_STATUS_LABEL,
	SUMMARY_TARGET_TYPE_LABEL,
} from '@/entities/summary/labels';
import { formatSummaryPeriod } from '@/shared/lib/format-summary-period';
import { MarkdownContent } from '@/shared/ui/markdown-content';
import { PageHeader } from '@/shared/ui/page-header';
import { SUMMARY_DETAIL_LABELS } from '@/views/summary-detail/constants';
import { useRegenerateSummary } from '@/views/summary-detail/hooks/use-regenerate-summary';
import { SummarySources } from '@/views/summary-detail/ui/summary-sources';
import css from './index.module.css';

type SummaryDetailViewProps = {
	summary: SummaryType;
	targetLabel: string;
};

export const SummaryDetailView: FC<SummaryDetailViewProps> = ({
	summary,
	targetLabel,
}) => {
	const regenerateMutation = useRegenerateSummary(summary.id);
	const hasContent = summary.content.length > 0;

	return (
		<div className={css.root}>
			<PageHeader
				title={targetLabel}
				description={SUMMARY_TARGET_TYPE_LABEL[summary.targetType]}
				actions={
					hasContent ? (
						<Button
							variant='default'
							loading={regenerateMutation.isLoading}
							onClick={() => regenerateMutation.mutate()}
						>
							{SUMMARY_DETAIL_LABELS.regenerate}
						</Button>
					) : null
				}
			/>

			<div className={css.meta}>
				<Badge
					variant='light'
					color={SUMMARY_STATUS_COLOR[summary.status]}
					radius='sm'
				>
					{SUMMARY_STATUS_LABEL[summary.status]}
				</Badge>

				<span className={css.period}>
					{SUMMARY_DETAIL_LABELS.period}
					<time dateTime={summary.periodStart}>
						{formatSummaryPeriod(summary.periodStart, summary.periodEnd)}
					</time>
				</span>
			</div>

			<SummarySources sources={summary.sources} />

			{hasContent ? (
				<section className={css.content} aria-label={targetLabel}>
					<MarkdownContent content={summary.content} />
				</section>
			) : (
				<p className={css.pending}>{SUMMARY_DETAIL_LABELS.pending}</p>
			)}
		</div>
	);
};
