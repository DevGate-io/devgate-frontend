import { Badge } from '@mantine/core';
import type { FC } from 'react';
import type { PipelineRunType } from '@/entities/pipeline';
import {
	PIPELINE_EVENT_LABEL,
	PROJECT_PIPELINES_LABELS,
} from '@/features/project-pipelines/constants';
import {
	getPipelineStatusBadgeColor,
	getPipelineStatusLabel,
} from '@/features/project-pipelines/lib/pipeline-status';
import { formatRelativeTime } from '@/shared/lib/format-relative-time';
import css from './index.module.css';

type PipelineRunHeaderProps = {
	run: PipelineRunType | null;
};

export const PipelineRunHeader: FC<PipelineRunHeaderProps> = ({ run }) => {
	if (!run) {
		return null;
	}

	const statusLabel = getPipelineStatusLabel(run.status, run.conclusion);
	const badgeColor = getPipelineStatusBadgeColor(run.status, run.conclusion);

	return (
		<header className={css.root}>
			<div className={css.titleGroup}>
				<h2 className={css.title}>
					{run.name}
					<span className={css.runNumber}>#{run.runNumber}</span>
				</h2>
				<Badge variant='light' color={badgeColor} radius='sm' size='sm'>
					{statusLabel}
				</Badge>
			</div>

			<dl className={css.meta}>
				<div className={css.metaItem}>
					<dt className={css.metaLabel}>
						{PROJECT_PIPELINES_LABELS.branchLabel}
					</dt>
					<dd className={css.metaValue}>{run.headBranch}</dd>
				</div>
				<div className={css.metaItem}>
					<dt className={css.metaLabel}>
						{PROJECT_PIPELINES_LABELS.commitLabel}
					</dt>
					<dd className={css.metaValue}>{run.headSha.slice(0, 7)}</dd>
				</div>
				<div className={css.metaItem}>
					<dt className={css.metaLabel}>
						{PROJECT_PIPELINES_LABELS.eventLabel}
					</dt>
					<dd className={css.metaValue}>
						{PIPELINE_EVENT_LABEL[run.event] ?? run.event}
					</dd>
				</div>
				<div className={css.metaItem}>
					<dt className={css.metaLabel}>
						{PROJECT_PIPELINES_LABELS.updatedAtLabel}
					</dt>
					<dd className={css.metaValue}>
						<time dateTime={run.updatedAt}>
							{formatRelativeTime(run.updatedAt)}
						</time>
					</dd>
				</div>
			</dl>

			<a
				className={css.link}
				href={run.htmlUrl}
				target='_blank'
				rel='noopener noreferrer'
			>
				{PROJECT_PIPELINES_LABELS.viewOnGithub} →
			</a>
		</header>
	);
};
