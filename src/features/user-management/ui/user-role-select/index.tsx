'use client';

import { Select } from '@mantine/core';
import type { FC } from 'react';
import { Role, type TeamMemberUserType } from '@/entities/user';
import {
	ROLE_OPTIONS,
	USER_MANAGEMENT_LABELS,
} from '@/features/user-management/constants';
import { useUpdateUserRole } from '@/features/user-management/hooks/use-update-user-role';

type UserRoleSelectProps = {
	user: TeamMemberUserType;
	size?: 'sm' | 'xs';
	className?: string;
};

const isRole = (value: string): value is Role =>
	(Object.values(Role) as string[]).includes(value);

export const UserRoleSelect: FC<UserRoleSelectProps> = ({
	user,
	size = 'sm',
	className,
}) => {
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

	return (
		<Select
			aria-label={USER_MANAGEMENT_LABELS.roleLabel}
			className={className}
			data={ROLE_OPTIONS}
			value={user.role}
			onChange={handleRoleChange}
			disabled={mutation.isLoading}
			allowDeselect={false}
			radius='md'
			size={size}
		/>
	);
};
