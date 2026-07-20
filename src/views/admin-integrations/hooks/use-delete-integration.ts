'use client';

import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import { deleteIntegration } from '@/shared/api/integrations/delete-integration';
import { INTEGRATION_QUERY_KEYS } from '@/shared/api/integrations/query-keys';
import { ADMIN_INTEGRATIONS_MODAL_LABELS } from '@/views/admin-integrations/constants';

export const useDeleteIntegration = () => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation((id: string) => deleteIntegration(id), {
		onSuccess: async () => {
			notifications.show({
				color: 'green',
				title: ADMIN_INTEGRATIONS_MODAL_LABELS.deleteSuccessTitle,
				message: ADMIN_INTEGRATIONS_MODAL_LABELS.deleteSuccessMessage,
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
	});
};
