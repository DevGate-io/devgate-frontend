'use client';

import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import { ORGANIZATION_QUERY_KEYS } from '@/shared/api/organizations/query-keys';
import { organizationsRepository } from '@/shared/api/organizations/repository';
import type { UpdateDepartmentDtoType } from '@/shared/api/organizations/types';
import {
	ADMIN_ORGANIZATION_LABELS,
	DEPARTMENT_FORM_LABELS,
} from '@/views/admin-organization/constants';

type UpdateDepartmentVariablesType = {
	departmentId: string;
	dto: UpdateDepartmentDtoType;
};

export const useUpdateDepartment = (organizationId: string) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation(
		({ departmentId, dto }: UpdateDepartmentVariablesType) =>
			organizationsRepository.updateDepartment(
				organizationId,
				departmentId,
				dto,
			),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: DEPARTMENT_FORM_LABELS.updateSuccessTitle,
					message: DEPARTMENT_FORM_LABELS.updateSuccessMessage,
				});
				await queryClient.invalidateQueries([ORGANIZATION_QUERY_KEYS.LIST]);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: ADMIN_ORGANIZATION_LABELS.errorTitle,
					message:
						error instanceof Error
							? error.message
							: ADMIN_ORGANIZATION_LABELS.errorMessage,
				});
			},
		},
	);
};
