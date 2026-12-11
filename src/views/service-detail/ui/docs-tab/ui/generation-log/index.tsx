'use client';

import { Button } from '@mantine/core';
import { useEffect, useRef, useState } from 'react';
import type { ReadmeGenerationEventType } from '@/entities/readme';
import { formatDuration } from '@/shared/lib/format-duration';
import { formatTime } from '@/shared/lib/format-time';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import { formatGenerationEvent } from './format-event';
import styles from './index.module.css';

const STALE_AFTER_MS = 5 * 60 * 1000;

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

export const GenerationLog = ({
	events,
	isActive,
	since,
	isLoading,
	isError,
	onRetry,
}: GenerationLogProps) => {
	const listRef = useRef<HTMLOListElement>(null);
	const [now, setNow] = useState(Date.now);

	useEffect(() => {
		if (!isActive) {
			return;
		}
		const timer = window.setInterval(() => setNow(Date.now()), 1000);
		return () => window.clearInterval(timer);
	}, [isActive]);

	useEffect(() => {
		const list = listRef.current;
		if (list && events.length > 0) {
			list.scrollTop = list.scrollHeight;
		}
	}, [events.length]);

	const lastActivity = events.at(-1)?.createdAt ?? since;
	const lastActivityAt = Date.parse(lastActivity);
	const elapsed = now - lastActivityAt;
	const isStale =
		isActive && Number.isFinite(lastActivityAt) && elapsed > STALE_AFTER_MS;

	return (
		<section aria-labelledby='generation-log-title' className={styles.root}>
			<div className={styles.header}>
				<h3 id='generation-log-title' className={styles.title}>
					{README_DOCS_LABELS.journalTitle}
				</h3>
				{isActive ? (
					<span className={styles.hint}>
						{README_DOCS_LABELS.journalActiveHint}
					</span>
				) : null}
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
			) : events.length === 0 ? (
				<p className={styles.empty}>{README_DOCS_LABELS.journalEmpty}</p>
			) : (
				<ol className={styles.list} ref={listRef}>
					{events.map((event) => (
						<li
							key={event.id}
							className={`${styles.row} ${levelClass[event.level]}`}
						>
							<time className={styles.time} dateTime={event.createdAt}>
								{formatTime(event.createdAt)}
							</time>
							<span className={styles.message}>
								{event.level === 'warning' ? (
									<span className={styles.warning}>
										{README_DOCS_LABELS.journalLevelWarning}:{' '}
									</span>
								) : null}
								{event.level === 'error' ? (
									<span className={styles.error}>
										{README_DOCS_LABELS.journalLevelError}:{' '}
									</span>
								) : null}
								{formatGenerationEvent(event)}
							</span>
						</li>
					))}
				</ol>
			)}

			{isStale ? (
				<p className={styles.stale}>
					{README_DOCS_LABELS.journalStale} · {formatDuration(elapsed)} —{' '}
					{README_DOCS_LABELS.journalStaleHint}
				</p>
			) : null}
		</section>
	);
};
