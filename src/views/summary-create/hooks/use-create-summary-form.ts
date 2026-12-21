'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import { SUMMARY_QUERY_KEYS } from '@/shared/api/summaries/query-keys';
import { summariesRepository } from '@/shared/api/summaries/repository';
import { pageConfig } from '@/shared/config/page.config';
import { SUMMARY_CREATE_LABELS } from '@/views/summary-create/constants';
import { buildCreateSummaryDto } from '@/views/summary-create/lib/build-create-summary-dto';
import {
	SUMMARY_CREATE_FORM_DEFAULT_STATE,
	SUMMARY_CREATE_FORM_VALIDATORS,
} from '@/views/summary-create/models/summary-create-form.constants';
import type { SummaryCreateFormStateType } from '@/views/summary-create/types';

export const useCreateSummaryForm = () => {
	const router = useRouter();
	const queryClient = useQueryClient();

	const form = useForm<SummaryCreateFormStateType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		validate: {
			targetType: SUMMARY_CREATE_FORM_VALIDATORS.targetType.check,
			targetId: SUMMARY_CREATE_FORM_VALIDATORS.targetId.check,
		},
		initialValues: SUMMARY_CREATE_FORM_DEFAULT_STATE,
	});

	const mutation = useMutation(
		(state: SummaryCreateFormStateType) =>
			summariesRepository.create(buildCreateSummaryDto(state)),
		{
			onSuccess: async (created) => {
				notifications.show({
					color: 'green',
					title: SUMMARY_CREATE_LABELS.successTitle,
					message: SUMMARY_CREATE_LABELS.successMessage,
				});
				await queryClient.invalidateQueries([SUMMARY_QUERY_KEYS.LIST]);
				router.push(pageConfig.summaries.summary(created.id));
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: SUMMARY_CREATE_LABELS.errorTitle,
					message:
						error instanceof Error
							? error.message
							: SUMMARY_CREATE_LABELS.errorMessage,
				});
			},
		},
	);

	return {
		form,
		handlers: {
			handleSubmit: (state: SummaryCreateFormStateType) =>
				mutation.mutate(state),
			handleCancel: () => router.push(pageConfig.summaries.list),
		},
		state: {
			isLoading: mutation.isLoading,
		},
	};
};
