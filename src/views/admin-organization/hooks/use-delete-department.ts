'use client';

import { notifications } from '@mantine/notifications';
import { isAxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import { ORGANIZATION_QUERY_KEYS } from '@/shared/api/organizations/query-keys';
import { organizationsRepository } from '@/shared/api/organizations/repository';
import {
	ADMIN_ORGANIZATION_LABELS,
	DELETE_DEPARTMENT_LABELS,
} from '@/views/admin-organization/constants';

export const useDeleteDepartment = (organizationId: string) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation(
		(departmentId: string) =>
			organizationsRepository.deleteDepartment(organizationId, departmentId),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: DELETE_DEPARTMENT_LABELS.successTitle,
					message: DELETE_DEPARTMENT_LABELS.successMessage,
				});
				await queryClient.invalidateQueries([ORGANIZATION_QUERY_KEYS.LIST]);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: ADMIN_ORGANIZATION_LABELS.errorTitle,
					message:
						isAxiosError(error) && error.response?.status === 409
							? DELETE_DEPARTMENT_LABELS.hasTeams
							: ADMIN_ORGANIZATION_LABELS.errorMessage,
				});
			},
		},
	);
};
