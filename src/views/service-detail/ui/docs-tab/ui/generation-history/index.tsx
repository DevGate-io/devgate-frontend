'use client';

import { Badge, Loader, Pagination } from '@mantine/core';
import type { FC } from 'react';
import { useEffect, useState } from 'react';
import { README_GENERATIONS_PAGE_SIZE } from '@/shared/api/readme/get-readme-generations';
import { formatDate } from '@/shared/lib/format-date';
import { ContentBuilder } from '@/shared/ui/content-builder';
import {
	README_DOCS_LABELS,
	README_REVIEW_STATUS_COLOR,
	README_REVIEW_STATUS_LABEL,
	README_STATUS_COLOR,
	README_STATUS_LABEL,
	README_TRIGGER_LABEL,
} from '@/views/service-detail/ui/docs-tab/constants';
import { useReadmeGenerations } from '@/views/service-detail/ui/docs-tab/hooks/use-readme-generations';
import css from './index.module.css';

type GenerationHistoryProps = {
	serviceId: string;
	onOpen: (generationId: string) => void;
};

export const GenerationHistory: FC<GenerationHistoryProps> = ({
	serviceId,
	onOpen,
}) => {
	const [page, setPage] = useState(1);
	const generationsQuery = useReadmeGenerations(serviceId, page);
	const totalPages = Math.max(
		1,
		Math.ceil(
			(generationsQuery.data?.total ?? 0) / README_GENERATIONS_PAGE_SIZE,
		),
	);

	useEffect(() => {
		if (page > totalPages) {
			setPage(totalPages);
		}
	}, [page, totalPages]);

	return (
		<section className={css.root}>
			<h2 className={css.title}>{README_DOCS_LABELS.historyTitle}</h2>
			<ContentBuilder
				data={generationsQuery.data?.items}
				isLoading={generationsQuery.isLoading}
				isError={generationsQuery.isError}
				onRetry={() => {
					void generationsQuery.refetch();
				}}
				empty={<p className={css.empty}>{README_DOCS_LABELS.historyEmpty}</p>}
			>
				{(generations) => (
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
			</ContentBuilder>
			{totalPages > 1 && (
				<nav
					className={css.pagination}
					aria-label={README_DOCS_LABELS.historyPaginationLabel}
				>
					<Pagination
						total={totalPages}
						value={Math.min(page, totalPages)}
						onChange={setPage}
						radius='md'
						color='lavender'
					/>
				</nav>
			)}
		</section>
	);
};
