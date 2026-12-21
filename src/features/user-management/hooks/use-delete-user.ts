'use client';

import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import { USER_MANAGEMENT_LABELS } from '@/features/user-management/constants';
import { USER_QUERY_KEYS } from '@/shared/api/users/query-keys';
import { usersRepository } from '@/shared/api/users/repository';

type UseDeleteUserOptionsType = {
	redirectTo?: string;
};

export const useDeleteUser = (options?: UseDeleteUserOptionsType) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation((id: string) => usersRepository.delete(id), {
		onSuccess: async () => {
			notifications.show({
				color: 'green',
				title: USER_MANAGEMENT_LABELS.deleteSuccessTitle,
				message: USER_MANAGEMENT_LABELS.deleteSuccessMessage,
			});
			await queryClient.invalidateQueries([USER_QUERY_KEYS.LIST]);

			if (options?.redirectTo) {
				router.push(options.redirectTo);

				return;
			}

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
