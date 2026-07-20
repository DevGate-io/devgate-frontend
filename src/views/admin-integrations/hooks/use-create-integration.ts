'use client';

import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import {
	type CreateIntegrationDtoType,
	createIntegration,
} from '@/shared/api/integrations/create-integration';
import { INTEGRATION_QUERY_KEYS } from '@/shared/api/integrations/query-keys';
import { ADMIN_INTEGRATIONS_MODAL_LABELS } from '@/views/admin-integrations/constants';

export const useCreateIntegration = () => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation(
		(dto: CreateIntegrationDtoType) => createIntegration(dto),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: ADMIN_INTEGRATIONS_MODAL_LABELS.createSuccessTitle,
					message: ADMIN_INTEGRATIONS_MODAL_LABELS.createSuccessMessage,
				});
				await queryClient.invalidateQueries([INTEGRATION_QUERY_KEYS.LIST]);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: ADMIN_INTEGRATIONS_MODAL_LABELS.errorTitle,
					message:
						error instanceof Error
							? error.message
							: ADMIN_INTEGRATIONS_MODAL_LABELS.errorMessage,
				});
			},
		},
	);
};
