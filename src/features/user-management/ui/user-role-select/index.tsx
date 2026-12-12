'use client';

import { Select } from '@mantine/core';
import type { FC } from 'react';
import type { TeamMemberUserType } from '@/entities/user';
import {
	ROLE_OPTIONS,
	USER_MANAGEMENT_LABELS,
} from '@/features/user-management/constants';
import { useUserRoleSelect } from '@/features/user-management/hooks/use-user-role-select';

type UserRoleSelectProps = {
	user: TeamMemberUserType;
	size?: 'sm' | 'xs';
	className?: string;
};

export const UserRoleSelect: FC<UserRoleSelectProps> = ({
	user,
	size = 'sm',
	className,
}) => {
	const { isUpdating, handleRoleChange } = useUserRoleSelect(user);

	return (
		<Select
			aria-label={USER_MANAGEMENT_LABELS.roleLabel}
			className={className}
			data={ROLE_OPTIONS}
			value={user.role}
			onChange={handleRoleChange}
			disabled={isUpdating}
			allowDeselect={false}
			radius='md'
			size={size}
		/>
	);
};
