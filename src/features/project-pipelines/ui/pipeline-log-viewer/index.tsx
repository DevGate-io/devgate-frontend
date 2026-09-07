'use client';

import { Badge } from '@mantine/core';
import { type FC, useEffect, useRef, useState } from 'react';
import { useQuery } from 'react-query';
import type { PipelineJobType } from '@/entities/pipeline';
import { PROJECT_PIPELINES_LABELS } from '@/features/project-pipelines/constants';
import {
	getPipelineStatusBadgeColor,
	getPipelineStatusLabel,
	isActiveJobStatus,
} from '@/features/project-pipelines/lib/pipeline-status';
import { PipelineStreamStatus } from '@/features/project-pipelines/types';
import { getPipelineJobLog } from '@/shared/api/pipelines/get-pipeline-job-log';
import { PIPELINE_QUERY_KEYS } from '@/shared/api/pipelines/query-keys';
import css from './index.module.css';

const AUTO_SCROLL_THRESHOLD_PX = 40;

type PipelineLogViewerProps = {
	job: PipelineJobType | null;
	streamedLog: string | undefined;
	streamStatus: PipelineStreamStatus;
	errorMessage: string | null;
	integrationId: string | null;
	project: string;
};

export const PipelineLogViewer: FC<PipelineLogViewerProps> = ({
	job,
	streamedLog,
	streamStatus,
	errorMessage,
	integrationId,
	project,
}) => {
	const [stickToBottom, setStickToBottom] = useState(true);
	const logRef = useRef<HTMLPreElement>(null);

	const logQuery = useQuery(
		[PIPELINE_QUERY_KEYS.LOG, integrationId, project, job?.id],
		() =>
			getPipelineJobLog({
				integrationId: integrationId ?? '',
				project,
				jobId: job?.id ?? 0,
			}),
		{
			enabled:
				job !== null && job.status === 'completed' && streamedLog === undefined,
		},
	);

	const logText = streamedLog ?? logQuery.data ?? '';

	useEffect(() => {
		if (stickToBottom && logRef.current && logText.length > 0) {
			logRef.current.scrollTop = logRef.current.scrollHeight;
		}
	}, [logText, stickToBottom]);

	const handleScroll = () => {
		const logElement = logRef.current;

		if (!logElement) {
			return;
		}

		setStickToBottom(
			logElement.scrollHeight - logElement.scrollTop - logElement.clientHeight <
				AUTO_SCROLL_THRESHOLD_PX,
		);
	};

	if (!job) {
		return null;
	}

	const isJobActive = isActiveJobStatus(job.status);
	const isLoadingLog = streamedLog === undefined && logQuery.isLoading;
	const isWaitingStream = isJobActive && !logText;
	const lineCount = logText ? logText.split('\n').length : 0;
	const statusLabel = getPipelineStatusLabel(job.status, job.conclusion);

	return (
		<section
			className={css.root}
			aria-label={PROJECT_PIPELINES_LABELS.logTitle}
		>
			<header className={css.header}>
				<div className={css.headerGroup}>
					<h3 className={css.title}>{job.name}</h3>
					<Badge
						variant='light'
						color={getPipelineStatusBadgeColor(job.status, job.conclusion)}
						radius='sm'
						size='xs'
					>
						{statusLabel}
					</Badge>
				</div>
				{lineCount > 0 && (
					<span className={css.lineCount}>
						{lineCount} {PROJECT_PIPELINES_LABELS.logLineLabel}
					</span>
				)}
			</header>

			{isLoadingLog || isWaitingStream ? (
				<p className={css.loading}>{PROJECT_PIPELINES_LABELS.loadingLog}</p>
			) : logText ? (
				<pre ref={logRef} className={css.log} onScroll={handleScroll}>
					{logText}
				</pre>
			) : (
				<p className={css.empty}>{PROJECT_PIPELINES_LABELS.noLog}</p>
			)}

			{streamStatus === PipelineStreamStatus.CONNECTING && (
				<footer className={css.footer}>
					<span className={css.footerDot} aria-hidden='true' />
					{PROJECT_PIPELINES_LABELS.streamConnecting}
				</footer>
			)}
			{streamStatus === PipelineStreamStatus.ERROR && (
				<footer className={css.footerError}>
					{errorMessage ?? PROJECT_PIPELINES_LABELS.streamError}
				</footer>
			)}
		</section>
	);
};
