import type { FC } from 'react';
import type { ProjectType } from '@/entities/project';
import type { TeamType } from '@/entities/team';
import { formatDate } from '@/shared/lib/format-date';
import { PROJECT_DETAIL_LABELS } from '@/views/project-detail/constants';
import css from './index.module.css';

type OverviewTabProps = {
	project: ProjectType;
	team: TeamType | undefined;
};

export const OverviewTab: FC<OverviewTabProps> = ({ project, team }) => {
	return (
		<section className={css.root}>
			<dl className={css.meta}>
				<div className={css.metaRow}>
					<dt className={css.metaLabel}>{PROJECT_DETAIL_LABELS.slug}</dt>
					<dd className={css.metaValue}>{project.slug}</dd>
				</div>
				<div className={css.metaRow}>
					<dt className={css.metaLabel}>{PROJECT_DETAIL_LABELS.team}</dt>
					<dd className={css.metaValue}>{team?.name ?? project.teamId}</dd>
				</div>
				<div className={css.metaRow}>
					<dt className={css.metaLabel}>{PROJECT_DETAIL_LABELS.createdAt}</dt>
					<dd className={css.metaValue}>
						<time dateTime={project.createdAt}>
							{formatDate(project.createdAt)}
						</time>
					</dd>
				</div>
				<div className={css.metaRow}>
					<dt className={css.metaLabel}>{PROJECT_DETAIL_LABELS.updatedAt}</dt>
					<dd className={css.metaValue}>
						<time dateTime={project.updatedAt}>
							{formatDate(project.updatedAt)}
						</time>
					</dd>
				</div>
			</dl>
		</section>
	);
};
