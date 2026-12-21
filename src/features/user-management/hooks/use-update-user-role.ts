'use client';

import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import type { Role } from '@/entities/user';
import { USER_MANAGEMENT_LABELS } from '@/features/user-management/constants';
import { USER_QUERY_KEYS } from '@/shared/api/users/query-keys';
import { usersRepository } from '@/shared/api/users/repository';

type UpdateRoleArgs = {
	userId: string;
	role: Role;
	userLabel: string;
};

export const useUpdateUserRole = () => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation(
		({ userId, role }: UpdateRoleArgs) =>
			usersRepository.updateRole(userId, { role }),
		{
			onSuccess: async (updated, vars) => {
				notifications.show({
					color: 'green',
					title: USER_MANAGEMENT_LABELS.updateSuccessTitle,
					message: `${vars.userLabel} → ${updated.role}`,
				});

				await queryClient.invalidateQueries([USER_QUERY_KEYS.LIST]);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: USER_MANAGEMENT_LABELS.updateErrorTitle,
					message:
						error instanceof Error
							? error.message
							: USER_MANAGEMENT_LABELS.updateErrorMessage,
				});
			},
		},
	);
};
