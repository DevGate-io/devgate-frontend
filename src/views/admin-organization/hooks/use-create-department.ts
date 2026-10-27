'use client';

import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import {
	type CreateDepartmentInOrganizationDtoType,
	createDepartment,
} from '@/shared/api/organizations/create-department';
import { ORGANIZATION_QUERY_KEYS } from '@/shared/api/organizations/query-keys';
import {
	ADMIN_ORGANIZATION_LABELS,
	DEPARTMENT_FORM_LABELS,
} from '@/views/admin-organization/constants';

export const useCreateDepartment = (organizationId: string) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation(
		(dto: CreateDepartmentInOrganizationDtoType) =>
			createDepartment(organizationId, dto),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: DEPARTMENT_FORM_LABELS.createSuccessTitle,
					message: DEPARTMENT_FORM_LABELS.createSuccessMessage,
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
