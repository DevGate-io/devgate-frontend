import type { FC } from 'react';
import type { TeamMemberUserType } from '@/entities/user';
import { ContentBuilder } from '@/shared/ui/content-builder';
import {
	ADMIN_USERS_LABELS,
	ADMIN_USERS_MODAL_LABELS,
} from '@/views/admin-users/constants';
import { UserRow } from '@/views/admin-users/ui/user-row';
import css from '../../index.module.css';

type UsersTableProps = {
	users: TeamMemberUserType[];
	onEdit: (user: TeamMemberUserType) => void;
	onDelete: (user: TeamMemberUserType) => void;
};

export const UsersTable: FC<UsersTableProps> = ({
	users,
	onEdit,
	onDelete,
}) => {
	return (
		<ContentBuilder
			data={users}
			emptyState={{
				title: ADMIN_USERS_LABELS.emptyTitle,
				description: ADMIN_USERS_LABELS.emptyDescription,
			}}
		>
			{(items) => (
				<div className={css.tableWrap}>
					<table className={css.table}>
						<thead>
							<tr>
								<th scope='col' className={css.th}>
									{ADMIN_USERS_LABELS.headerName}
								</th>
								<th scope='col' className={css.th}>
									{ADMIN_USERS_LABELS.headerEmail}
								</th>
								<th scope='col' className={css.th}>
									{ADMIN_USERS_LABELS.headerRole}
								</th>
								<th scope='col' className={css.th}>
									{ADMIN_USERS_LABELS.headerLastLogin}
								</th>
								<th scope='col' className={css.th}>
									{ADMIN_USERS_MODAL_LABELS.actions}
								</th>
							</tr>
						</thead>
						<tbody>
							{items.map((user) => (
								<UserRow
									key={user.id}
									user={user}
									onEdit={onEdit}
									onDelete={onDelete}
								/>
							))}
						</tbody>
					</table>
				</div>
			)}
		</ContentBuilder>
	);
};
