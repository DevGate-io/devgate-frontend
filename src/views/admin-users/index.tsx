'use client';

import type { FC } from 'react';
import type { TeamMemberUserType } from '@/entities/user';
import { UserDeleteModal } from '@/features/user-management/ui/user-delete-modal';
import { PageHeader } from '@/shared/ui/page-header';
import { ADMIN_USERS_LABELS } from '@/views/admin-users/constants';
import { useAdminUsers } from '@/views/admin-users/hooks/use-admin-users';
import { UserFormModal } from '@/views/admin-users/ui/user-form-modal';
import { UsersTable } from '@/views/admin-users/ui/users-table';
import { UsersToolbar } from '@/views/admin-users/ui/users-toolbar';
import css from './index.module.css';

type AdminUsersViewProps = {
	users: TeamMemberUserType[];
};

export const AdminUsersView: FC<AdminUsersViewProps> = ({ users }) => {
	const { state, handlers } = useAdminUsers();

	return (
		<div className={css.root}>
			<PageHeader
				title={ADMIN_USERS_LABELS.title}
				description={ADMIN_USERS_LABELS.description}
			/>

			<UsersToolbar onAddUser={handlers.openCreate} />

			<UsersTable
				users={users}
				onEdit={handlers.handleEdit}
				onDelete={handlers.handleDelete}
			/>

			<UserFormModal
				opened={state.createOpen}
				onClose={handlers.closeCreate}
				onSubmit={handlers.handleCreate}
				loading={state.isCreating}
				mode='create'
			/>

			<UserFormModal
				opened={state.editUser != null}
				onClose={handlers.closeEdit}
				onSubmit={handlers.handleUpdate}
				loading={state.isUpdating}
				mode='edit'
				initialValues={{
					fullName: state.editUser?.fullName,
					email: state.editUser?.email,
					role: state.editUser?.role,
				}}
			/>

			<UserDeleteModal
				opened={state.deleteUser != null}
				onClose={handlers.closeDelete}
				onConfirm={handlers.handleConfirmDelete}
				user={state.deleteUser}
				loading={state.isDeleting}
			/>
		</div>
	);
};
