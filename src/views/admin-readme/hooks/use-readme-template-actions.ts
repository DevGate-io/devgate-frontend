'use client';

import { notifications } from '@mantine/notifications';
import { useMutation, useQueryClient } from 'react-query';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { readmeRepository } from '@/shared/api/readme/repository';
import { getApiErrorMessage } from '@/shared/lib/get-api-error-message';
import { ADMIN_README_LABELS } from '@/views/admin-readme/constants';

export const useReadmeTemplateActions = () => {
	const queryClient = useQueryClient();
	const invalidate = async () => {
		await Promise.all([
			queryClient.invalidateQueries([README_QUERY_KEYS.TEMPLATES]),
			queryClient.invalidateQueries([README_QUERY_KEYS.SETTINGS]),
		]);
	};

	const onError = (error: unknown) => {
		notifications.show({
			color: 'danger',
			title: ADMIN_README_LABELS.common.errorTitle,
			message: getApiErrorMessage(
				error,
				ADMIN_README_LABELS.common.errorMessage,
			),
		});
	};

	const createMutation = useMutation(readmeRepository.createTemplate, {
		onSuccess: async () => {
			await invalidate();
		},
		onError,
	});
	const updateMutation = useMutation(
		({
			id,
			dto,
		}: {
			id: string;
			dto: Parameters<typeof readmeRepository.updateTemplate>[1];
		}) => readmeRepository.updateTemplate(id, dto),
		{ onSuccess: invalidate, onError },
	);
	const deleteMutation = useMutation(readmeRepository.deleteTemplate, {
		onSuccess: invalidate,
		onError,
	});

	return {
		create: createMutation.mutateAsync,
		update: updateMutation.mutateAsync,
		remove: deleteMutation.mutateAsync,
		isCreating: createMutation.isLoading,
		isUpdating: updateMutation.isLoading,
		isDeleting: deleteMutation.isLoading,
	};
};
