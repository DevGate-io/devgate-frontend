'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useMutation, useQueryClient } from 'react-query';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { readmeRepository } from '@/shared/api/readme/repository';
import { getApiErrorMessage } from '@/shared/lib/get-api-error-message';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';

export type ReadmeGenerateFormValuesType = {
	templateId: string | null;
	providerId: string | null;
	model: string | null;
	force: boolean;
};

type UseReadmeGenerateParams = {
	serviceId: string;
	onSuccess: () => void;
};

export const useReadmeGenerate = ({
	serviceId,
	onSuccess,
}: UseReadmeGenerateParams) => {
	const queryClient = useQueryClient();
	const form = useForm<ReadmeGenerateFormValuesType>({
		mode: 'controlled',
		initialValues: {
			templateId: null,
			providerId: null,
			model: null,
			force: false,
		},
	});

	const mutation = useMutation(
		(values: ReadmeGenerateFormValuesType) =>
			readmeRepository.generate(serviceId, {
				templateId: values.templateId,
				providerId: values.providerId,
				model: values.model,
				force: values.force,
			}),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: README_DOCS_LABELS.generateSuccessTitle,
					message: README_DOCS_LABELS.generateSuccessMessage,
				});
				await Promise.all([
					queryClient.invalidateQueries([
						README_QUERY_KEYS.GENERATIONS,
						serviceId,
					]),
					queryClient.invalidateQueries([
						README_QUERY_KEYS.SETTINGS,
						serviceId,
					]),
				]);
				onSuccess();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: README_DOCS_LABELS.generateErrorTitle,
					message: getApiErrorMessage(error, README_DOCS_LABELS.errorMessage),
				});
			},
		},
	);

	return {
		form,
		isLoading: mutation.isLoading,
		handleSubmit: form.onSubmit((values) => mutation.mutate(values)),
	};
};
