import { Badge } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import type {
	AuditAction,
	AuditEventType,
	AuditTargetType,
} from '@/entities/audit-event';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { EmptyState } from '@/shared/ui/empty-state';
import {
	ADMIN_AUDIT_LABELS,
	AUDIT_ACTION_COLOR,
	DEFAULT_AUDIT_ACTION_COLOR,
	getAuditActionLabel,
	TARGET_TYPE_LABEL,
} from '@/views/admin-audit/constants';
import { formatEventTime } from '@/views/admin-audit/lib/format-event-time';
import { getTargetHref } from '@/views/admin-audit/lib/get-target-href';
import { PROFILE_LABELS } from '@/views/profile/constants';
import css from './index.module.css';

type UserActivityPanelProps = {
	events: AuditEventType[];
	isCurrentUser: boolean;
};

export const UserActivityPanel: FC<UserActivityPanelProps> = ({
	events,
	isCurrentUser,
}) => {
	const title = isCurrentUser
		? PROFILE_LABELS.myActivityTitle
		: PROFILE_LABELS.activityTitle;

	const emptyText = isCurrentUser
		? PROFILE_LABELS.myActivityEmpty
		: PROFILE_LABELS.activityEmpty;

	return (
		<section className={css.root}>
			<h2 className={css.title}>{title}</h2>

			<ContentBuilder
				data={events}
				empty={<EmptyState variant='inline' title={emptyText} />}
			>
				{(items) => (
					<ul className={css.list}>
						{items.map((event) => {
							const href = getTargetHref(event);

							return (
								<li key={event.id} className={css.item}>
									<div className={css.row}>
										<Badge
											variant='light'
											color={
												AUDIT_ACTION_COLOR[event.action as AuditAction] ??
												DEFAULT_AUDIT_ACTION_COLOR
											}
											radius='sm'
											size='sm'
										>
											{getAuditActionLabel(event.action)}
										</Badge>
										<time className={css.time} dateTime={event.createdAt}>
											{formatEventTime(event.createdAt)}
										</time>
									</div>
									<div className={css.target}>
										<span className={css.targetType}>
											{TARGET_TYPE_LABEL[
												event.target.type as AuditTargetType
											] ??
												event.target.type ??
												ADMIN_AUDIT_LABELS.headerTarget}
										</span>{' '}
										{href ? (
											<Link className={css.targetLink} href={href}>
												{event.target.label}
											</Link>
										) : (
											<span>{event.target.label}</span>
										)}
									</div>
								</li>
							);
						})}
					</ul>
				)}
			</ContentBuilder>
		</section>
	);
};
