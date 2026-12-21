'use client';

import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import { USER_MANAGEMENT_LABELS } from '@/features/user-management/constants';
import { USER_QUERY_KEYS } from '@/shared/api/users/query-keys';
import { usersRepository } from '@/shared/api/users/repository';
import type { UpdateUserDtoType } from '@/shared/api/users/types';
import { ADMIN_USERS_MODAL_LABELS } from '@/views/admin-users/constants';

export const useUpdateUser = () => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation((dto: UpdateUserDtoType) => usersRepository.update(dto), {
		onSuccess: async () => {
			notifications.show({
				color: 'green',
				title: ADMIN_USERS_MODAL_LABELS.updateSuccessTitle,
				message: ADMIN_USERS_MODAL_LABELS.updateSuccessMessage,
			});
			await queryClient.invalidateQueries([USER_QUERY_KEYS.LIST]);
			router.refresh();
		},
		onError: (error) => {
			notifications.show({
				color: 'danger',
				title: USER_MANAGEMENT_LABELS.errorTitle,
				message:
					error instanceof Error
						? error.message
						: USER_MANAGEMENT_LABELS.errorMessage,
			});
		},
	});
};
