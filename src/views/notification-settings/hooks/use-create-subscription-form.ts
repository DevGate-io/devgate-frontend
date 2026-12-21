'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import { NotificationChannel } from '@/entities/notification';
import { NOTIFICATION_QUERY_KEYS } from '@/shared/api/notifications/query-keys';
import { notificationsRepository } from '@/shared/api/notifications/repository';
import type { CreateSubscriptionDtoType } from '@/shared/api/notifications/types';
import { NOTIFICATION_SETTINGS_LABELS } from '@/views/notification-settings/constants';
import { buildCreateSubscriptionDto } from '@/views/notification-settings/lib/build-create-subscription-dto';
import {
	SUBSCRIPTION_FORM_DEFAULT_STATE,
	SUBSCRIPTION_FORM_VALIDATORS,
} from '@/views/notification-settings/models/subscription-form.constants';
import type { SubscriptionFormStateType } from '@/views/notification-settings/types';

export const useCreateSubscriptionForm = () => {
	const router = useRouter();
	const queryClient = useQueryClient();
	// Kept alongside the uncontrolled `form` (not read from `form.getValues()`)
	// so changing the channel re-renders the conditional webhook/telegram
	// fields — matches the `useRepoSelection` pattern in `views/template-form`.
	const [channel, setChannel] = useState(
		SUBSCRIPTION_FORM_DEFAULT_STATE.channel,
	);

	const form = useForm<SubscriptionFormStateType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		validate: {
			channel: SUBSCRIPTION_FORM_VALIDATORS.channel.check,
			webhookUrl: SUBSCRIPTION_FORM_VALIDATORS.webhookUrl.check,
			telegramChatId: SUBSCRIPTION_FORM_VALIDATORS.telegramChatId.check,
		},
		initialValues: SUBSCRIPTION_FORM_DEFAULT_STATE,
	});

	const mutation = useMutation(
		(state: SubscriptionFormStateType) =>
			notificationsRepository.createSubscription(
				buildCreateSubscriptionDto(state) satisfies CreateSubscriptionDtoType,
			),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: NOTIFICATION_SETTINGS_LABELS.successTitle,
					message: NOTIFICATION_SETTINGS_LABELS.successMessage,
				});
				await queryClient.invalidateQueries([
					NOTIFICATION_QUERY_KEYS.SUBSCRIPTIONS,
				]);
				form.reset();
				setChannel(SUBSCRIPTION_FORM_DEFAULT_STATE.channel);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: NOTIFICATION_SETTINGS_LABELS.errorTitle,
					message:
						error instanceof Error
							? error.message
							: NOTIFICATION_SETTINGS_LABELS.errorMessage,
				});
			},
		},
	);

	const handleChannelChange = (value: string | null) => {
		const nextChannel =
			(value as NotificationChannel | null) ?? NotificationChannel.IN_APP;
		setChannel(nextChannel);
		form.setFieldValue('channel', nextChannel);
	};

	return {
		form,
		channel,
		handlers: {
			handleSubmit: (state: SubscriptionFormStateType) =>
				mutation.mutate(state),
			handleChannelChange,
		},
		state: {
			isLoading: mutation.isLoading,
		},
	};
};
