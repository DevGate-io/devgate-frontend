import { Badge } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import type {
	AuditAction,
	AuditEventType,
	AuditTargetType,
} from '@/entities/audit-event';
import { pageConfig } from '@/shared/config/page.config';
import {
	ADMIN_AUDIT_LABELS,
	AUDIT_ACTION_COLOR,
	DEFAULT_AUDIT_ACTION_COLOR,
	getAuditActionLabel,
	TARGET_TYPE_LABEL,
} from '@/views/admin-audit/constants';
import { formatEventTime } from '@/views/admin-audit/lib/format-event-time';
import { getTargetHref } from '@/views/admin-audit/lib/get-target-href';
import css from './index.module.css';

type AuditRowProps = {
	event: AuditEventType;
	actorName: string;
};

export const AuditRow: FC<AuditRowProps> = ({ event, actorName }) => {
	const href = getTargetHref(event);

	return (
		<tr className={css.row}>
			<td className={css.timeCell}>
				<time dateTime={event.createdAt}>
					{formatEventTime(event.createdAt)}
				</time>
			</td>
			<td className={css.actorCell}>
				{actorName ? (
					<Link
						className={css.actorLink}
						href={pageConfig.users.user(event.actorId)}
					>
						{actorName}
					</Link>
				) : (
					ADMIN_AUDIT_LABELS.unknownActor
				)}
			</td>
			<td className={css.actionCell}>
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
			</td>
			<td className={css.targetCell}>
				<span className={css.targetType}>
					{TARGET_TYPE_LABEL[event.target.type as AuditTargetType] ??
						event.target.type}
				</span>{' '}
				{href ? (
					<Link className={css.targetLink} href={href}>
						{event.target.label}
					</Link>
				) : (
					<span className={css.targetLabel}>{event.target.label}</span>
				)}
			</td>
		</tr>
	);
};
