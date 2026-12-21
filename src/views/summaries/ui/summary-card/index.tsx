'use client';

import { Badge } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import type { SummaryType } from '@/entities/summary';
import {
	SUMMARY_STATUS_COLOR,
	SUMMARY_STATUS_LABEL,
} from '@/entities/summary/labels';
import { pageConfig } from '@/shared/config/page.config';
import { formatSummaryPeriod } from '@/shared/lib/format-summary-period';
import { SUMMARIES_LABELS } from '@/views/summaries/constants';
import { getSummaryPreview } from '@/views/summaries/lib/get-summary-preview';
import css from './index.module.css';

type SummaryCardProps = {
	summary: SummaryType;
	targetLabel: string;
};

export const SummaryCard: FC<SummaryCardProps> = ({ summary, targetLabel }) => {
	const href = pageConfig.summaries.summary(summary.id);

	return (
		<article className={css.root}>
			<header className={css.head}>
				<h2 className={css.name}>
					<Link className={css.nameLink} href={href}>
						{targetLabel}
					</Link>
				</h2>
				<Badge
					variant='light'
					color={SUMMARY_STATUS_COLOR[summary.status]}
					radius='sm'
					className={css.statusBadge}
				>
					{SUMMARY_STATUS_LABEL[summary.status]}
				</Badge>
			</header>

			{summary.content ? (
				<p className={css.preview}>{getSummaryPreview(summary.content)}</p>
			) : (
				<p className={css.previewEmpty}>
					{SUMMARY_STATUS_LABEL[summary.status]}
				</p>
			)}

			<dl className={css.meta}>
				<div className={css.metaItem}>
					<dt className={css.metaLabel}>{SUMMARIES_LABELS.period}</dt>
					<dd className={css.metaValue}>
						<time dateTime={summary.periodStart}>
							{formatSummaryPeriod(summary.periodStart, summary.periodEnd)}
						</time>
					</dd>
				</div>
			</dl>
		</article>
	);
};
