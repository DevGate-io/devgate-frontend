'use client';

import { Button } from '@mantine/core';
import type { FC } from 'react';
import type { TeamMemberUserType } from '@/entities/user';
import { UserDeleteModal } from '@/features/user-management/ui/user-delete-modal';
import { UserRoleSelect } from '@/features/user-management/ui/user-role-select';
import { PROFILE_LABELS } from '@/views/profile/constants';
import { useProfileAdminActions } from '@/views/profile/ui/profile-header/ui/admin-actions/hooks/use-profile-admin-actions';
import css from './index.module.css';

type AdminActionsProps = {
	user: TeamMemberUserType;
};

export const AdminActions: FC<AdminActionsProps> = ({ user }) => {
	const { state, handlers } = useProfileAdminActions(user);

	return (
		<>
			<UserRoleSelect user={user} className={css.roleSelect} />

			<Button
				type='button'
				color='danger'
				variant='light'
				onClick={handlers.openDelete}
			>
				{PROFILE_LABELS.deleteUserButton}
			</Button>

			<UserDeleteModal
				opened={state.isDeleteOpen}
				onClose={handlers.closeDelete}
				onConfirm={handlers.confirmDelete}
				user={user}
				loading={state.isDeleting}
			/>
		</>
	);
};
