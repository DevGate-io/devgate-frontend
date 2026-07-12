'use client';

import { Button } from '@mantine/core';
import { type FC, useState } from 'react';
import type { TeamMemberUserType } from '@/entities/user';
import { useDeleteUser } from '@/features/user-management/hooks/use-delete-user';
import { UserDeleteModal } from '@/features/user-management/ui/user-delete-modal';
import { UserRoleSelect } from '@/features/user-management/ui/user-role-select';
import { pageConfig } from '@/shared/config/page.config';
import { PROFILE_LABELS } from '@/views/profile/constants';
import css from './index.module.css';

type AdminActionsProps = {
	user: TeamMemberUserType;
};

export const AdminActions: FC<AdminActionsProps> = ({ user }) => {
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const deleteMutation = useDeleteUser({ redirectTo: pageConfig.adminUsers });

	const handleDeleteConfirm = () => {
		deleteMutation.mutate(user.id, {
			onSuccess: () => setIsDeleteOpen(false),
		});
	};

	return (
		<>
			<UserRoleSelect user={user} className={css.roleSelect} />

			<Button
				type='button'
				color='danger'
				variant='light'
				onClick={() => setIsDeleteOpen(true)}
			>
				{PROFILE_LABELS.deleteUserButton}
			</Button>

			<UserDeleteModal
				opened={isDeleteOpen}
				onClose={() => setIsDeleteOpen(false)}
				onConfirm={handleDeleteConfirm}
				user={user}
				loading={deleteMutation.isLoading}
			/>
		</>
	);
};
