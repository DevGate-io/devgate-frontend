'use client';

import Link from 'next/link';
import type { FC } from 'react';
import type { TeamMemberUserType } from '@/entities/user';
import { UserRoleSelect } from '@/features/user-management/ui/user-role-select';
import { pageConfig } from '@/shared/config/page.config';
import { formatLastLogin } from '@/shared/lib/format-last-login';
import {
	ADMIN_USERS_LABELS,
	ADMIN_USERS_MODAL_LABELS,
} from '@/views/admin-users/constants';
import { PencilIcon, TrashIcon } from '@/views/admin-users/icons';
import { getNameInitials } from '@/views/team-detail/lib/get-name-initials';
import css from './index.module.css';

type UserRowProps = {
	user: TeamMemberUserType;
	onEdit: (user: TeamMemberUserType) => void;
	onDelete: (user: TeamMemberUserType) => void;
};

export const UserRow: FC<UserRowProps> = ({ user, onEdit, onDelete }) => {
	return (
		<tr className={css.row}>
			<td className={css.identityCell}>
				<span className={css.avatar} aria-hidden='true'>
					{getNameInitials(user.fullName)}
				</span>
				<Link className={css.name} href={pageConfig.users.user(user.id)}>
					{user.fullName}
				</Link>
			</td>
			<td className={css.emailCell}>{user.email}</td>
			<td className={css.roleCell}>
				<UserRoleSelect user={user} />
			</td>
			<td className={css.lastLoginCell}>
				{user.lastLogin ? (
					<time dateTime={user.lastLogin}>
						{formatLastLogin(user.lastLogin, ADMIN_USERS_LABELS.neverLoggedIn)}
					</time>
				) : (
					<span className={css.muted}>{ADMIN_USERS_LABELS.neverLoggedIn}</span>
				)}
			</td>
			<td className={css.actionsCell}>
				<button
					type='button'
					className={css.iconBtn}
					aria-label={ADMIN_USERS_MODAL_LABELS.editUser}
					onClick={() => onEdit(user)}
				>
					<PencilIcon />
				</button>
				<button
					type='button'
					className={css.iconBtn}
					aria-label={ADMIN_USERS_MODAL_LABELS.deleteUser}
					onClick={() => onDelete(user)}
				>
					<TrashIcon />
				</button>
			</td>
		</tr>
	);
};
