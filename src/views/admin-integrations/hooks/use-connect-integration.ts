'use client';

import { notifications } from '@mantine/notifications';
import { useMutation } from 'react-query';
import { integrationsRepository } from '@/shared/api/integrations/repository';
import { ADMIN_INTEGRATIONS_MODAL_LABELS } from '@/views/admin-integrations/constants';

export const useConnectIntegration = () => {
	return useMutation(
		({ id, accessToken }: { id: string; accessToken: string }) =>
			integrationsRepository.connect(id, accessToken),
		{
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
