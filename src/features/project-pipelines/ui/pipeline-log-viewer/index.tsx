'use client';

import { Badge } from '@mantine/core';
import type { FC } from 'react';
import type { PipelineJobType } from '@/entities/pipeline';
import { PROJECT_PIPELINES_LABELS } from '@/features/project-pipelines/constants';
import { usePipelineLogViewer } from '@/features/project-pipelines/hooks/use-pipeline-log-viewer';
import { PipelineStreamStatus } from '@/features/project-pipelines/types';
import css from './index.module.css';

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
	const {
		logRef,
		logText,
		isLoadingLog,
		isWaitingStream,
		lineCount,
		statusLabel,
		statusColor,
		handleScroll,
	} = usePipelineLogViewer({ job, streamedLog, integrationId, project });

	if (!job) {
		return null;
	}

	return (
		<section
			className={css.root}
			aria-label={PROJECT_PIPELINES_LABELS.logTitle}
		>
			<header className={css.header}>
				<div className={css.headerGroup}>
					<h3 className={css.title}>{job.name}</h3>
					<Badge variant='light' color={statusColor} radius='sm' size='xs'>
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
