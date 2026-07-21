import type { FC } from 'react';
import type { AuditEventType } from '@/entities/audit-event';
import type { TeamMemberUserType } from '@/entities/user';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { PageHeader } from '@/shared/ui/page-header';
import { ADMIN_AUDIT_LABELS } from '@/views/admin-audit/constants';
import { AuditPagination } from '@/views/admin-audit/ui/audit-pagination';
import { AuditRow } from '@/views/admin-audit/ui/audit-row';
import { AuditToolbar } from '@/views/admin-audit/ui/audit-toolbar';
import css from './index.module.css';

type AdminAuditViewProps = {
	events: AuditEventType[];
	users: TeamMemberUserType[];
	page: number;
	totalPages: number;
};

export const AdminAuditView: FC<AdminAuditViewProps> = ({
	events,
	users,
	totalPages,
}) => {
	const userById = new Map(users.map((user) => [user.id, user]));
	const actorOptions = users.map((user) => ({
		value: user.id,
		label: user.fullName,
	}));

	return (
		<div className={css.root}>
			<PageHeader
				title={ADMIN_AUDIT_LABELS.title}
				description={ADMIN_AUDIT_LABELS.description}
			/>

			<AuditToolbar actorOptions={actorOptions} />

			<ContentBuilder
				data={events}
				emptyState={{
					title: ADMIN_AUDIT_LABELS.emptyTitle,
					description: ADMIN_AUDIT_LABELS.emptyDescription,
				}}
			>
				{(items) => (
					<div className={css.tableWrap}>
						<table className={css.table}>
							<thead>
								<tr>
									<th scope='col' className={css.th}>
										{ADMIN_AUDIT_LABELS.headerWhen}
									</th>
									<th scope='col' className={css.th}>
										{ADMIN_AUDIT_LABELS.headerActor}
									</th>
									<th scope='col' className={css.th}>
										{ADMIN_AUDIT_LABELS.headerAction}
									</th>
									<th scope='col' className={css.th}>
										{ADMIN_AUDIT_LABELS.headerTarget}
									</th>
								</tr>
							</thead>
							<tbody>
								{items.map((event) => (
									<AuditRow
										key={event.id}
										event={event}
										actorName={userById.get(event.actorId)?.fullName ?? ''}
									/>
								))}
							</tbody>
						</table>
					</div>
				)}
			</ContentBuilder>

			<AuditPagination totalPages={totalPages} />
		</div>
	);
};
