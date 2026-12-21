'use client';

import type { FC } from 'react';
import { TEAM_DEPARTMENT_LABELS } from '@/entities/team';
import { TEAMS_LABELS } from '@/views/teams/constants';
import css from '../../index.module.css';

type TeamCardMetaProps = {
	departmentName: string;
	membersLabel: string;
	ownersCount: number;
	servicesLabel: string;
	createdDateLabel: string;
	createdAt: string;
};

export const TeamCardMeta: FC<TeamCardMetaProps> = ({
	departmentName,
	membersLabel,
	ownersCount,
	servicesLabel,
	createdDateLabel,
	createdAt,
}) => {
	return (
		<dl className={css.meta}>
			<div className={css.metaItem}>
				<dt className={css.metaLabel}>{TEAM_DEPARTMENT_LABELS.label}</dt>
				<dd className={css.metaValue}>{departmentName}</dd>
			</div>
			<div className={css.metaItem}>
				<dt className={css.metaLabel}>{TEAMS_LABELS.membersCount}</dt>
				<dd className={css.metaValue}>{membersLabel}</dd>
			</div>
			<div className={css.metaItem}>
				<dt className={css.metaLabel}>{TEAMS_LABELS.ownersCount}</dt>
				<dd className={css.metaValue}>{ownersCount}</dd>
			</div>
			<div className={css.metaItem}>
				<dt className={css.metaLabel}>{TEAMS_LABELS.servicesCount}</dt>
				<dd className={css.metaValue}>{servicesLabel}</dd>
			</div>
			<div className={css.metaItem}>
				<dt className={css.metaLabel}>{TEAMS_LABELS.createdAt}</dt>
				<dd className={css.metaValue}>
					<time dateTime={createdAt}>{createdDateLabel}</time>
				</dd>
			</div>
		</dl>
	);
};
