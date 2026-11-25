import { Badge } from '@mantine/core';
import type { FC } from 'react';
import type { AuditAction, AuditEventType } from '@/entities/audit-event';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { EmptyState } from '@/shared/ui/empty-state';
import {
	AUDIT_ACTION_COLOR,
	DEFAULT_AUDIT_ACTION_COLOR,
	getAuditActionLabel,
} from '@/views/admin-audit/constants';
import { formatEventTime } from '@/views/admin-audit/lib/format-event-time';
import { SERVICE_DETAIL_LABELS } from '@/views/service-detail/constants';
import css from './index.module.css';

type RecentActivityPanelProps = {
	events: AuditEventType[];
	usersById: Record<string, string>;
};

export const RecentActivityPanel: FC<RecentActivityPanelProps> = ({
	events,
	usersById,
}) => {
	return (
		<article className={css.root}>
			<h2 className={css.title}>{SERVICE_DETAIL_LABELS.activityTitle}</h2>

			<ContentBuilder
				data={events}
				empty={
					<EmptyState
						variant='inline'
						title={SERVICE_DETAIL_LABELS.activityEmpty}
					/>
				}
			>
				{(items) => (
					<ul className={css.list}>
						{items.map((event) => (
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
								<span className={css.actor}>
									{usersById[event.actorId] ?? event.actorId}
								</span>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</article>
	);
};
