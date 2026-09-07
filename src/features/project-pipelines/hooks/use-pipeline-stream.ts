'use client';

import { useEffect, useState } from 'react';
import type { PipelineJobType } from '@/entities/pipeline';
import { PROJECT_PIPELINES_LABELS } from '@/features/project-pipelines/constants';
import { parseSseBlock } from '@/features/project-pipelines/lib/parse-sse';
import { isActiveJobStatus } from '@/features/project-pipelines/lib/pipeline-status';
import {
	type PipelineStreamEventType,
	type PipelineStreamStateType,
	PipelineStreamStatus,
	type UsePipelineStreamParamsType,
} from '@/features/project-pipelines/types';
import { refreshSession } from '@/shared/api/auth/refresh-session';
import { getPipelineJobLog } from '@/shared/api/pipelines/get-pipeline-job-log';

const STREAM_URL_PREFIX = '/api/pipelines';
const RECONNECT_DELAY_MS = 3_000;
const MAX_RECONNECT_ATTEMPTS = 5;

const INITIAL_STATE: PipelineStreamStateType = {
	run: null,
	jobs: [],
	logs: {},
	status: PipelineStreamStatus.IDLE,
	errorMessage: null,
};

export const usePipelineStream = ({
	integrationId,
	project,
	runId,
}: UsePipelineStreamParamsType): PipelineStreamStateType => {
	const [state, setState] = useState<PipelineStreamStateType>(INITIAL_STATE);

	useEffect(() => {
		setState(INITIAL_STATE);

		if (!integrationId || !project || !runId) {
			return;
		}

		const controller = new AbortController();
		let attempts = 0;
		let refreshed = false;
		let finished = false;
		let timer: number | undefined;
		let basesByJob: Record<number, string> = {};
		let chunksByJob: Record<number, string[]> = {};
		let requestedJobs = new Set<number>();
		let lastJobs: PipelineJobType[] = [];

		const assembleLogs = (): Record<number, string> => {
			const logs: Record<number, string> = {};
			const jobIds = new Set([
				...Object.keys(basesByJob),
				...Object.keys(chunksByJob),
			]);

			for (const jobId of jobIds) {
				logs[Number(jobId)] =
					(basesByJob[Number(jobId)] ?? '') +
					(chunksByJob[Number(jobId)] ?? []).join('');
			}

			return logs;
		};

		const publishLogs = () => {
			setState((previous) => ({ ...previous, logs: assembleLogs() }));
		};

		const requestBaseLog = (jobId: number) => {
			if (requestedJobs.has(jobId)) {
				return;
			}

			requestedJobs.add(jobId);

			getPipelineJobLog({ integrationId, project, jobId })
				.then((log) => {
					if (!controller.signal.aborted) {
						basesByJob = { ...basesByJob, [jobId]: log };
						publishLogs();
					}
				})
				.catch(() => {});
		};

		const finalizeStreamedLogs = (jobs: PipelineJobType[]) => {
			for (const job of jobs) {
				if (basesByJob[job.id] === undefined) {
					continue;
				}

				getPipelineJobLog({ integrationId, project, jobId: job.id })
					.then((log) => {
						if (!controller.signal.aborted) {
							basesByJob = { ...basesByJob, [job.id]: log };
							chunksByJob = { ...chunksByJob, [job.id]: [] };
							publishLogs();
						}
					})
					.catch(() => {});
			}
		};

		const applyEvent = (event: PipelineStreamEventType) => {
			switch (event.type) {
				case 'run':
					setState((previous) => ({
						...previous,
						run: event.data,
						status: PipelineStreamStatus.STREAMING,
					}));
					break;
				case 'jobs':
					lastJobs = event.data;
					setState((previous) => ({
						...previous,
						jobs: event.data,
						status: PipelineStreamStatus.STREAMING,
					}));

					for (const job of event.data) {
						if (isActiveJobStatus(job.status)) {
							requestBaseLog(job.id);
						}
					}
					break;
				case 'log':
					chunksByJob = {
						...chunksByJob,
						[event.data.jobId]: [
							...(chunksByJob[event.data.jobId] ?? []),
							event.data.content,
						],
					};
					publishLogs();
					break;
				case 'done':
					finished = true;
					finalizeStreamedLogs(lastJobs);
					setState((previous) => ({
						...previous,
						run: event.data,
						status: PipelineStreamStatus.DONE,
					}));
					break;
				case 'error':
					finished = true;
					setState((previous) => ({
						...previous,
						status: PipelineStreamStatus.ERROR,
						errorMessage: event.data.message,
					}));
					break;
			}
		};

		const connect = async (): Promise<boolean> => {
			setState((previous) => ({
				...previous,
				status: PipelineStreamStatus.CONNECTING,
			}));

			const streamUrl = `${STREAM_URL_PREFIX}/${integrationId}/runs/${runId}/stream?project=${encodeURIComponent(project)}`;
			const response = await fetch(streamUrl, {
				signal: controller.signal,
			});

			if (response.status === 401 && !refreshed) {
				refreshed = true;

				try {
					await refreshSession();
				} catch {
					// Refresh failed — fall through to the retry/error path below.
				}
			}

			if (!response.ok || !response.body) {
				return false;
			}

			const reader = response.body.getReader();
			const decoder = new TextDecoder();
			let buffer = '';

			while (true) {
				const { done, value } = await reader.read();

				if (done) {
					break;
				}

				buffer += decoder.decode(value, { stream: true });

				let separatorIndex = buffer.indexOf('\n\n');

				while (separatorIndex >= 0) {
					const block = buffer.slice(0, separatorIndex);
					buffer = buffer.slice(separatorIndex + 2);

					const event = parseSseBlock(block);

					if (event) {
						applyEvent(event);
					}

					separatorIndex = buffer.indexOf('\n\n');
				}
			}

			return true;
		};

		const reconnect = async (): Promise<boolean> => {
			await new Promise((resolve) => {
				timer = window.setTimeout(resolve, RECONNECT_DELAY_MS);
			});

			return controller.signal.aborted;
		};

		const run = async () => {
			while (!finished && attempts < MAX_RECONNECT_ATTEMPTS) {
				try {
					const connected = await connect();

					if (finished || controller.signal.aborted) {
						break;
					}

					if (!connected) {
						attempts += 1;
					} else {
						attempts = 0;
						requestedJobs = new Set();
						basesByJob = {};
						chunksByJob = {};
						setState((previous) => ({ ...previous, logs: {} }));
					}

					if (attempts >= MAX_RECONNECT_ATTEMPTS) {
						setState((previous) => ({
							...previous,
							status: PipelineStreamStatus.ERROR,
							errorMessage: PROJECT_PIPELINES_LABELS.streamError,
						}));
						break;
					}

					if (await reconnect()) {
						break;
					}
				} catch {
					attempts += 1;

					if (controller.signal.aborted) {
						break;
					}

					if (await reconnect()) {
						break;
					}
				}
			}
		};

		run();

		return () => {
			controller.abort();

			if (timer !== undefined) {
				window.clearTimeout(timer);
			}
		};
	}, [integrationId, project, runId]);

	return state;
};
