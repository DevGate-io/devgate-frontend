'use client';

import { useState } from 'react';
import type { TeamMemberUserType } from '@/entities/user';
import { useDeleteUser } from '@/features/user-management/hooks/use-delete-user';
import { pageConfig } from '@/shared/config/page.config';

export const useProfileAdminActions = (user: TeamMemberUserType) => {
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const deleteMutation = useDeleteUser({ redirectTo: pageConfig.admin.users });

	return {
		state: {
			isDeleteOpen,
			isDeleting: deleteMutation.isLoading,
		},
		handlers: {
			openDelete: () => setIsDeleteOpen(true),
			closeDelete: () => setIsDeleteOpen(false),
			confirmDelete: () =>
				deleteMutation.mutate(user.id, {
					onSuccess: () => setIsDeleteOpen(false),
				}),
		},
	};
};
