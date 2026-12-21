import { Badge } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import type { ProjectType } from '@/entities/project';
import type { ServiceType } from '@/entities/service';
import type { TeamType } from '@/entities/team';
import { pageConfig } from '@/shared/config/page.config';
import { formatDate } from '@/shared/lib/format-date';
import { SERVICE_DETAIL_LABELS } from '@/views/service-detail/constants';
import css from '../../index.module.css';

type ServiceTagsMetaPanelProps = {
	service: ServiceType;
	ownerTeam: TeamType | undefined;
	project: ProjectType | undefined;
};

export const ServiceTagsMetaPanel: FC<ServiceTagsMetaPanelProps> = ({
	service,
	ownerTeam,
	project,
}) => {
	return (
		<article className={css.panel}>
			<h2 className={css.panelTitle}>{SERVICE_DETAIL_LABELS.tagsTitle}</h2>
			{service.tags.length > 0 ? (
				<ul className={css.tags}>
					{service.tags.map((tag) => (
						<li key={tag}>
							<Badge variant='light' color='lavender' radius='sm'>
								{tag}
							</Badge>
						</li>
					))}
				</ul>
			) : (
				<p className={css.environmentEmpty}>—</p>
			)}

			<dl className={`${css.meta} ${css.metaUnderTags}`}>
				<div className={css.metaRow}>
					<dt className={css.metaLabel}>{SERVICE_DETAIL_LABELS.owner}</dt>
					<dd className={css.metaValue}>
						{ownerTeam ? (
							<Link href={pageConfig.teams.team(ownerTeam.id)}>
								{ownerTeam.name}
							</Link>
						) : (
							service.ownerTeamId
						)}
					</dd>
				</div>
				<div className={css.metaRow}>
					<dt className={css.metaLabel}>{SERVICE_DETAIL_LABELS.project}</dt>
					<dd className={css.metaValue}>
						{project ? (
							<Link href={pageConfig.projects.project(project.id)}>
								{project.name}
							</Link>
						) : (
							service.projectId
						)}
					</dd>
				</div>
				{service.language && (
					<div className={css.metaRow}>
						<dt className={css.metaLabel}>{SERVICE_DETAIL_LABELS.language}</dt>
						<dd className={css.metaValue}>{service.language}</dd>
					</div>
				)}
				<div className={css.metaRow}>
					<dt className={css.metaLabel}>{SERVICE_DETAIL_LABELS.createdAt}</dt>
					<dd className={css.metaValue}>{formatDate(service.createdAt)}</dd>
				</div>
				<div className={css.metaRow}>
					<dt className={css.metaLabel}>{SERVICE_DETAIL_LABELS.updatedAt}</dt>
					<dd className={css.metaValue}>{formatDate(service.updatedAt)}</dd>
				</div>
			</dl>
		</article>
	);
};
