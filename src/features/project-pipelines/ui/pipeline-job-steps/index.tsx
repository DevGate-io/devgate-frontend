import { Badge } from '@mantine/core';
import clsx from 'clsx';
import type { FC } from 'react';
import type { PipelineJobType, PipelineStepType } from '@/entities/pipeline';
import { PROJECT_PIPELINES_LABELS } from '@/features/project-pipelines/constants';
import {
	getPipelineStatusBadgeColor,
	getPipelineStatusLabel,
} from '@/features/project-pipelines/lib/pipeline-status';
import css from './index.module.css';

type PipelineJobStepsProps = {
	jobs: PipelineJobType[];
	activeJobId: number | null;
	onSelectJob: (jobId: number) => void;
};

const getStepTone = (step: PipelineStepType): string => {
	if (step.conclusion === 'failure') {
		return css.toneFailure;
	}

	if (step.status === 'in_progress') {
		return css.toneProgress;
	}

	if (step.status === 'completed') {
		return css.toneSuccess;
	}

	return css.toneIdle;
};

export const PipelineJobSteps: FC<PipelineJobStepsProps> = ({
	jobs,
	activeJobId,
	onSelectJob,
}) => (
	<aside className={css.root} aria-label={PROJECT_PIPELINES_LABELS.jobsTitle}>
		<h2 className={css.title}>{PROJECT_PIPELINES_LABELS.jobsTitle}</h2>

		{jobs.length === 0 && (
			<p className={css.empty}>{PROJECT_PIPELINES_LABELS.noJobs}</p>
		)}

		<ul className={css.jobs}>
			{jobs.map((job) => (
				<li key={job.id} className={css.job}>
					<button
						type='button'
						className={clsx(
							css.jobButton,
							job.id === activeJobId && css.jobButtonActive,
						)}
						onClick={() => onSelectJob(job.id)}
						aria-pressed={job.id === activeJobId}
					>
						<span className={css.jobName}>{job.name}</span>
						<Badge
							variant='light'
							color={getPipelineStatusBadgeColor(job.status, job.conclusion)}
							radius='sm'
							size='xs'
						>
							{getPipelineStatusLabel(job.status, job.conclusion)}
						</Badge>
					</button>

					<ul className={css.steps}>
						{job.steps.map((step) => (
							<li key={step.number} className={css.step}>
								<span
									className={clsx(css.stepDot, getStepTone(step))}
									aria-hidden='true'
								/>
								<span className={css.stepName}>{step.name}</span>
							</li>
						))}
					</ul>
				</li>
			))}
		</ul>
	</aside>
);
