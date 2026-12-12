'use client';

import { Button } from '@mantine/core';
import type { FC } from 'react';
import type { ReadmeGenerationEventType } from '@/entities/readme';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import { useGenerationLog } from '@/views/service-detail/ui/docs-tab/hooks/use-generation-log';
import styles from './index.module.css';

type GenerationLogProps = {
	events: ReadmeGenerationEventType[];
	isActive: boolean;
	since: string;
	isLoading: boolean;
	isError: boolean;
	onRetry: () => void;
};

const levelClass = {
	info: '',
	warning: styles.levelWarning,
	error: styles.levelError,
} as const;

export const GenerationLog: FC<GenerationLogProps> = ({
	events,
	isActive,
	since,
	isLoading,
	isError,
	onRetry,
}) => {
	const { listRef, items, staleLabel, activeHint } = useGenerationLog({
		events,
		isActive,
		since,
	});

	return (
		<section aria-labelledby='generation-log-title' className={styles.root}>
			<div className={styles.header}>
				<h3 id='generation-log-title' className={styles.title}>
					{README_DOCS_LABELS.journalTitle}
				</h3>
				{activeHint ? <span className={styles.hint}>{activeHint}</span> : null}
			</div>

			{isError ? (
				<div className={styles.empty}>
					<span>{README_DOCS_LABELS.journalError}</span>
					<Button size='compact-sm' variant='subtle' onClick={onRetry}>
						{README_DOCS_LABELS.journalRetry}
					</Button>
				</div>
			) : isLoading ? (
				<p className={styles.empty}>{README_DOCS_LABELS.journalLoading}</p>
			) : items.length === 0 ? (
				<p className={styles.empty}>{README_DOCS_LABELS.journalEmpty}</p>
			) : (
				<ol className={styles.list} ref={listRef}>
					{items.map((item) => (
						<li
							key={item.id}
							className={`${styles.row} ${levelClass[item.level]}`}
						>
							<time className={styles.time} dateTime={item.dateTime}>
								{item.time}
							</time>
							<span className={styles.message}>
								{item.level === 'warning' ? (
									<span className={styles.warning}>
										{README_DOCS_LABELS.journalLevelWarning}:{' '}
									</span>
								) : null}
								{item.level === 'error' ? (
									<span className={styles.error}>
										{README_DOCS_LABELS.journalLevelError}:{' '}
									</span>
								) : null}
								{item.message}
							</span>
						</li>
					))}
				</ol>
			)}

			{staleLabel ? (
				<p className={styles.stale}>
					{README_DOCS_LABELS.journalStale} · {staleLabel} —{' '}
					{README_DOCS_LABELS.journalStaleHint}
				</p>
			) : null}
		</section>
	);
};
