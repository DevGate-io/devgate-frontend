'use client';

import { notifications } from '@mantine/notifications';
import { useMutation, useQueryClient } from 'react-query';
import { createReadmeTemplate } from '@/shared/api/readme/create-readme-template';
import { deleteReadmeTemplate } from '@/shared/api/readme/delete-readme-template';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { updateReadmeTemplate } from '@/shared/api/readme/update-readme-template';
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

	const createMutation = useMutation(createReadmeTemplate, {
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
			dto: Parameters<typeof updateReadmeTemplate>[1];
		}) => updateReadmeTemplate(id, dto),
		{ onSuccess: invalidate, onError },
	);
	const deleteMutation = useMutation(deleteReadmeTemplate, {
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
