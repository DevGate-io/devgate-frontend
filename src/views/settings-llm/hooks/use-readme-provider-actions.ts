'use client';

import { notifications } from '@mantine/notifications';
import { useMutation, useQueryClient } from 'react-query';
import { createReadmeProvider } from '@/shared/api/readme/create-readme-provider';
import { deleteReadmeProvider } from '@/shared/api/readme/delete-readme-provider';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { testReadmeProvider } from '@/shared/api/readme/test-readme-provider';
import { updateReadmeProvider } from '@/shared/api/readme/update-readme-provider';
import { getApiErrorMessage } from '@/shared/lib/get-api-error-message';
import { SETTINGS_LLM_LABELS } from '@/views/settings-llm/constants';

export const useReadmeProviderActions = () => {
	const queryClient = useQueryClient();
	const invalidate = async () => {
		await Promise.all([
			queryClient.invalidateQueries([README_QUERY_KEYS.PROVIDERS]),
			queryClient.invalidateQueries([README_QUERY_KEYS.SETTINGS]),
		]);
	};

	const onError = (error: unknown) => {
		notifications.show({
			color: 'danger',
			title: SETTINGS_LLM_LABELS.common.errorTitle,
			message: getApiErrorMessage(
				error,
				SETTINGS_LLM_LABELS.common.errorMessage,
			),
		});
	};

	const createMutation = useMutation(createReadmeProvider, {
		onSuccess: async () => {
			notifications.show({
				color: 'green',
				title: SETTINGS_LLM_LABELS.providers.createSuccessTitle,
				message: SETTINGS_LLM_LABELS.providers.createSuccessMessage,
			});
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
			dto: Parameters<typeof updateReadmeProvider>[1];
		}) => updateReadmeProvider(id, dto),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: SETTINGS_LLM_LABELS.providers.updateSuccessTitle,
					message: SETTINGS_LLM_LABELS.providers.updateSuccessMessage,
				});
				await invalidate();
			},
			onError,
		},
	);
	const deleteMutation = useMutation(deleteReadmeProvider, {
		onSuccess: invalidate,
		onError,
	});
	const testMutation = useMutation(testReadmeProvider, {
		onSuccess: (result) => {
			notifications.show({
				color: result.ok ? 'green' : 'danger',
				title: result.ok
					? SETTINGS_LLM_LABELS.providers.testOkTitle
					: SETTINGS_LLM_LABELS.providers.testFailTitle,
				message: result.detail ?? undefined,
			});
		},
		onError,
	});

	return {
		create: createMutation.mutateAsync,
		update: updateMutation.mutateAsync,
		remove: deleteMutation.mutateAsync,
		test: testMutation.mutate,
		isCreating: createMutation.isLoading,
		isUpdating: updateMutation.isLoading,
		isDeleting: deleteMutation.isLoading,
		testingId: testMutation.isLoading ? testMutation.variables : undefined,
	};
};
