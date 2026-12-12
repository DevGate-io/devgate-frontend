'use client';

import type { TeamMemberUserType } from '@/entities/user';
import { useUpdateUserRole } from '@/features/user-management/hooks/use-update-user-role';
import { isRole } from '@/features/user-management/lib/is-role';

export const useUserRoleSelect = (user: TeamMemberUserType) => {
	const mutation = useUpdateUserRole();

	const handleRoleChange = (value: string | null) => {
		if (!value || !isRole(value) || value === user.role) {
			return;
		}

		mutation.mutate({
			userId: user.id,
			role: value,
			userLabel: user.fullName,
		});
	};

	return { isUpdating: mutation.isLoading, handleRoleChange };
};
