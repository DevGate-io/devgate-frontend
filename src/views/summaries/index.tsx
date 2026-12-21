'use client';

import { Button } from '@mantine/core';
import { useRouter } from 'next/navigation';
import type { FC } from 'react';
import type { SummaryType } from '@/entities/summary';
import { pageConfig } from '@/shared/config/page.config';
import { getSummaryTargetLabel } from '@/shared/lib/get-summary-target-label';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { PageHeader } from '@/shared/ui/page-header';
import { SUMMARIES_LABELS } from '@/views/summaries/constants';
import { SummaryCard } from '@/views/summaries/ui/summary-card';
import css from './index.module.css';

type SummariesViewProps = {
	summaries: SummaryType[];
	targetLabelById: Record<string, string>;
};

export const SummariesView: FC<SummariesViewProps> = ({
	summaries,
	targetLabelById,
}) => {
	const router = useRouter();

	return (
		<div className={css.root}>
			<PageHeader
				title={SUMMARIES_LABELS.title}
				description={SUMMARIES_LABELS.description}
				actions={
					<Button onClick={() => router.push(pageConfig.summaries.newSummary)}>
						{SUMMARIES_LABELS.createAction}
					</Button>
				}
			/>

			<ContentBuilder
				data={summaries}
				emptyState={{
					title: SUMMARIES_LABELS.emptyTitle,
					description: SUMMARIES_LABELS.emptyDescription,
				}}
			>
				{(items) => (
					<ul className={css.grid}>
						{items.map((summary) => (
							<li key={summary.id}>
								<SummaryCard
									summary={summary}
									targetLabel={getSummaryTargetLabel(
										summary.targetType,
										summary.targetId,
										targetLabelById,
									)}
								/>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</div>
	);
};
