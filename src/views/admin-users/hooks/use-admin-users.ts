'use client';

import { useState } from 'react';
import type { TeamMemberUserType } from '@/entities/user';
import { useDeleteUser } from '@/features/user-management/hooks/use-delete-user';
import { useCreateUser } from '@/views/admin-users/hooks/use-create-user';
import { useUpdateUser } from '@/views/admin-users/hooks/use-update-user';
import type { UserFormValuesType } from '@/views/admin-users/hooks/use-user-form-modal';

const buildUserDto = (values: UserFormValuesType) => ({
	fullName: values.fullName,
	email: values.email,
	password: values.password,
	role: values.role ?? undefined,
});

export const useAdminUsers = () => {
	const [createOpen, setCreateOpen] = useState(false);
	const [editUser, setEditUser] = useState<TeamMemberUserType | null>(null);
	const [deleteUser, setDeleteUser] = useState<TeamMemberUserType | null>(null);

	const createMutation = useCreateUser();
	const updateMutation = useUpdateUser();
	const deleteMutation = useDeleteUser();

	return {
		state: {
			createOpen,
			editUser,
			deleteUser,
			isCreating: createMutation.isLoading,
			isUpdating: updateMutation.isLoading,
			isDeleting: deleteMutation.isLoading,
		},
		handlers: {
			openCreate: () => setCreateOpen(true),
			closeCreate: () => setCreateOpen(false),
			handleEdit: (user: TeamMemberUserType) => setEditUser(user),
			closeEdit: () => setEditUser(null),
			handleDelete: (user: TeamMemberUserType) => setDeleteUser(user),
			closeDelete: () => setDeleteUser(null),
			handleCreate: (values: UserFormValuesType) => {
				createMutation.mutate(buildUserDto(values), {
					onSuccess: () => setCreateOpen(false),
				});
			},
			handleUpdate: (values: UserFormValuesType) => {
				if (!editUser) {
					return;
				}

				updateMutation.mutate(buildUserDto(values), {
					onSuccess: () => setEditUser(null),
				});
			},
			handleConfirmDelete: () => {
				if (!deleteUser) {
					return;
				}

				deleteMutation.mutate(deleteUser.id, {
					onSuccess: () => setDeleteUser(null),
				});
			},
		},
	};
};
