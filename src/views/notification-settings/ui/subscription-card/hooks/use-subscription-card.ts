'use client';

import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import type { ChangeEvent } from 'react';
import { useState } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import type { AuditAction } from '@/entities/audit-event';
import { AUDIT_ACTION_LABEL } from '@/entities/audit-event/labels';
import type { NotificationSubscriptionType } from '@/entities/notification';
import { deleteSubscription } from '@/shared/api/notifications/delete-subscription';
import { NOTIFICATION_QUERY_KEYS } from '@/shared/api/notifications/query-keys';
import { updateSubscription } from '@/shared/api/notifications/update-subscription';
import { NOTIFICATION_SETTINGS_LABELS } from '@/views/notification-settings/constants';

export const useSubscriptionCard = (
	subscription: NotificationSubscriptionType,
) => {
	const router = useRouter();
	const queryClient = useQueryClient();
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);

	const handleMutationError = (error: unknown) => {
		notifications.show({
			color: 'danger',
			title: NOTIFICATION_SETTINGS_LABELS.errorTitle,
			message:
				error instanceof Error
					? error.message
					: NOTIFICATION_SETTINGS_LABELS.errorMessage,
		});
	};

	const updateMutation = useMutation(
		(enabled: boolean) => updateSubscription(subscription.id, { enabled }),
		{
			onSuccess: async () => {
				await queryClient.invalidateQueries([
					NOTIFICATION_QUERY_KEYS.SUBSCRIPTIONS,
				]);
				router.refresh();
			},
			onError: handleMutationError,
		},
	);

	const deleteMutation = useMutation(
		() => deleteSubscription(subscription.id),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: NOTIFICATION_SETTINGS_LABELS.deleteSuccessTitle,
					message: NOTIFICATION_SETTINGS_LABELS.deleteSuccessMessage,
				});
				await queryClient.invalidateQueries([
					NOTIFICATION_QUERY_KEYS.SUBSCRIPTIONS,
				]);
				setIsDeleteOpen(false);
				router.refresh();
			},
			onError: handleMutationError,
		},
	);

	const actionTypesLabel =
		subscription.actionTypes.length > 0
			? subscription.actionTypes
					.map((action) => AUDIT_ACTION_LABEL[action as AuditAction] ?? action)
					.join(', ')
			: NOTIFICATION_SETTINGS_LABELS.allEventsLabel;

	return {
		state: {
			isDeleteOpen,
			actionTypesLabel,
			isToggling: updateMutation.isLoading,
			isDeleting: deleteMutation.isLoading,
		},
		handlers: {
			handleToggleEnabled: (event: ChangeEvent<HTMLInputElement>) =>
				updateMutation.mutate(event.currentTarget.checked),
			handleOpenDelete: () => setIsDeleteOpen(true),
			handleCloseDelete: () => setIsDeleteOpen(false),
			handleDeleteConfirm: () => deleteMutation.mutate(),
		},
	};
};
