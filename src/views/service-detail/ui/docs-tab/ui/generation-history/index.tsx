'use client';

import { Badge, Loader } from '@mantine/core';
import type { FC } from 'react';
import type { ReadmeGenerationSummaryType } from '@/entities/readme';
import { formatDate } from '@/shared/lib/format-date';
import {
	README_DOCS_LABELS,
	README_REVIEW_STATUS_COLOR,
	README_REVIEW_STATUS_LABEL,
	README_STATUS_COLOR,
	README_STATUS_LABEL,
	README_TRIGGER_LABEL,
} from '@/views/service-detail/ui/docs-tab/constants';
import css from './index.module.css';

type GenerationHistoryProps = {
	generations: ReadmeGenerationSummaryType[];
	onOpen: (generationId: string) => void;
};

export const GenerationHistory: FC<GenerationHistoryProps> = ({
	generations,
	onOpen,
}) => {
	return (
		<section className={css.root}>
			<h2 className={css.title}>{README_DOCS_LABELS.historyTitle}</h2>
			{generations.length === 0 ? (
				<p className={css.empty}>{README_DOCS_LABELS.historyEmpty}</p>
			) : (
				<ul className={css.list}>
					{generations.map((generation) => (
						<li key={generation.id}>
							<button
								type='button'
								className={css.item}
								onClick={() => onOpen(generation.id)}
							>
								<span className={css.itemMain}>
									{(generation.status === 'queued' ||
										generation.status === 'running') && (
										<Loader
											size={14}
											aria-hidden='true'
											type={generation.status === 'queued' ? 'dots' : 'oval'}
										/>
									)}
									<Badge
										variant='light'
										color={README_STATUS_COLOR[generation.status]}
										radius='sm'
									>
										{README_STATUS_LABEL[generation.status]}
									</Badge>
									{generation.reviewStatus !== 'none' && (
										<Badge
											variant='outline'
											color={
												README_REVIEW_STATUS_COLOR[generation.reviewStatus]
											}
											radius='sm'
										>
											{README_REVIEW_STATUS_LABEL[generation.reviewStatus]}
										</Badge>
									)}
									<span className={css.version}>v{generation.version}</span>
									<span className={css.trigger}>
										{README_TRIGGER_LABEL[generation.trigger] ??
											generation.trigger}
									</span>
								</span>
								<span className={css.itemMeta}>
									<time dateTime={generation.createdAt}>
										{formatDate(generation.createdAt)}
									</time>
									<span className={css.open}>
										{README_DOCS_LABELS.openGeneration} →
									</span>
								</span>
							</button>
						</li>
					))}
				</ul>
			)}
		</section>
	);
};
