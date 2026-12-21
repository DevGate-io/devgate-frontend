import { useEffect, useRef, useState } from 'react';
import { useQuery } from 'react-query';
import type { PipelineJobType } from '@/entities/pipeline';
import {
	getPipelineStatusBadgeColor,
	getPipelineStatusLabel,
	isActiveJobStatus,
} from '@/features/project-pipelines/lib/pipeline-status';
import { PIPELINE_QUERY_KEYS } from '@/shared/api/pipelines/query-keys';
import { pipelinesRepository } from '@/shared/api/pipelines/repository';

const AUTO_SCROLL_THRESHOLD_PX = 40;

type UsePipelineLogViewerParams = {
	job: PipelineJobType | null;
	streamedLog: string | undefined;
	integrationId: string | null;
	project: string;
};

export const usePipelineLogViewer = ({
	job,
	streamedLog,
	integrationId,
	project,
}: UsePipelineLogViewerParams) => {
	const [stickToBottom, setStickToBottom] = useState(true);
	const logRef = useRef<HTMLPreElement>(null);

	const logQuery = useQuery(
		[PIPELINE_QUERY_KEYS.LOG, integrationId, project, job?.id],
		() =>
			pipelinesRepository.getJobLog({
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

	const isJobActive = job ? isActiveJobStatus(job.status) : false;
	const isLoadingLog = streamedLog === undefined && logQuery.isLoading;
	const isWaitingStream = isJobActive && !logText;
	const lineCount = logText ? logText.split('\n').length : 0;

	return {
		logRef,
		logText,
		isLoadingLog,
		isWaitingStream,
		lineCount,
		statusLabel: job ? getPipelineStatusLabel(job.status, job.conclusion) : '',
		statusColor: job
			? getPipelineStatusBadgeColor(job.status, job.conclusion)
			: undefined,
		handleScroll,
	};
};
