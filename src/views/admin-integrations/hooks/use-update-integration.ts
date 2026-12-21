'use client';

import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import { INTEGRATION_QUERY_KEYS } from '@/shared/api/integrations/query-keys';
import { integrationsRepository } from '@/shared/api/integrations/repository';
import type { UpdateIntegrationDtoType } from '@/shared/api/integrations/types';
import { ADMIN_INTEGRATIONS_MODAL_LABELS } from '@/views/admin-integrations/constants';

export const useUpdateIntegration = () => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation(
		({ id, dto }: { id: string; dto: UpdateIntegrationDtoType }) =>
			integrationsRepository.update(id, dto),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: ADMIN_INTEGRATIONS_MODAL_LABELS.updateSuccessTitle,
					message: ADMIN_INTEGRATIONS_MODAL_LABELS.updateSuccessMessage,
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
