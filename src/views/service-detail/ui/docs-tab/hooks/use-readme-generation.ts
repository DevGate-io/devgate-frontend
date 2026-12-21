'use client';

import { notifications } from '@mantine/notifications';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import type { ReadmeGenerationStatus } from '@/entities/readme';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { readmeRepository } from '@/shared/api/readme/repository';
import { getApiErrorMessage } from '@/shared/lib/get-api-error-message';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';

export const README_ACTIVE_STATUSES = new Set<ReadmeGenerationStatus>([
	'queued',
	'running',
]);

export const useReadmeGeneration = (generationId: string | null) =>
	useQuery(
		[README_QUERY_KEYS.GENERATION, generationId],
		() => readmeRepository.getGeneration(generationId ?? ''),
		{
			enabled: generationId !== null,
			refetchInterval: (data) =>
				data && README_ACTIVE_STATUSES.has(data.status) ? 4000 : false,
		},
	);

type UseReadmeGenerationActionsParams = {
	serviceId: string;
	onRetried: () => void;
};

export const useReadmeGenerationActions = ({
	serviceId,
	onRetried,
}: UseReadmeGenerationActionsParams) => {
	const queryClient = useQueryClient();

	const invalidate = async () => {
		await Promise.all([
			queryClient.invalidateQueries([README_QUERY_KEYS.GENERATIONS, serviceId]),
			queryClient.invalidateQueries([README_QUERY_KEYS.CURRENT, serviceId]),
			queryClient.invalidateQueries([README_QUERY_KEYS.SETTINGS, serviceId]),
			queryClient.invalidateQueries([README_QUERY_KEYS.GENERATION]),
			queryClient.invalidateQueries([README_QUERY_KEYS.EVENTS]),
		]);
	};

	const editMutation = useMutation(
		({
			generationId,
			content,
			comment,
		}: {
			generationId: string;
			content: string;
			comment?: string | null;
		}) =>
			readmeRepository.updateGenerationContent(generationId, {
				content,
				comment: comment ?? null,
			}),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: README_DOCS_LABELS.reviewSavedTitle,
					message: README_DOCS_LABELS.reviewSavedMessage,
				});
				await invalidate();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: README_DOCS_LABELS.reviewErrorTitle,
					message: getApiErrorMessage(error, README_DOCS_LABELS.errorMessage),
				});
			},
		},
	);

	const approveMutation = useMutation(
		({
			generationId,
			comment,
		}: {
			generationId: string;
			comment?: string | null;
		}) => readmeRepository.approveGeneration(generationId, comment),
		{
			onSuccess: async (generation) => {
				if (generation.commitStatus === 'committed') {
					notifications.show({
						color: 'green',
						title: README_DOCS_LABELS.reviewApprovedTitle,
						message: README_DOCS_LABELS.reviewApprovedMessage,
					});
				} else if (generation.skipReason === 'no_changes') {
					notifications.show({
						color: 'blue',
						title: README_DOCS_LABELS.reviewNoChangesTitle,
						message: README_DOCS_LABELS.reviewNoChangesMessage,
					});
				} else if (generation.commitStatus === 'failed') {
					notifications.show({
						color: 'danger',
						title: README_DOCS_LABELS.reviewErrorTitle,
						message: generation.error ?? README_DOCS_LABELS.errorMessage,
					});
				}
				await invalidate();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: README_DOCS_LABELS.reviewErrorTitle,
					message: getApiErrorMessage(error, README_DOCS_LABELS.errorMessage),
				});
			},
		},
	);

	const rejectMutation = useMutation(
		({
			generationId,
			comment,
		}: {
			generationId: string;
			comment?: string | null;
		}) => readmeRepository.rejectGeneration(generationId, comment),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'yellow',
					title: README_DOCS_LABELS.reviewRejectedTitle,
					message: README_DOCS_LABELS.reviewRejectedMessage,
				});
				await invalidate();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: README_DOCS_LABELS.reviewErrorTitle,
					message: getApiErrorMessage(error, README_DOCS_LABELS.errorMessage),
				});
			},
		},
	);

	const cancelMutation = useMutation(readmeRepository.cancelGeneration, {
		onSettled: invalidate,
		onError: (error) => {
			notifications.show({
				color: 'danger',
				title: README_DOCS_LABELS.cancelFailed,
				message: getApiErrorMessage(error, README_DOCS_LABELS.errorMessage),
			});
		},
	});

	const retryMutation = useMutation(readmeRepository.retryGeneration, {
		onSuccess: async () => {
			notifications.show({
				color: 'green',
				title: README_DOCS_LABELS.retrySuccessTitle,
				message: README_DOCS_LABELS.retrySuccessMessage,
			});
			await invalidate();
			onRetried();
		},
		onError: (error) => {
			notifications.show({
				color: 'danger',
				title: README_DOCS_LABELS.retryErrorTitle,
				message: getApiErrorMessage(error, README_DOCS_LABELS.errorMessage),
			});
		},
	});

	return {
		edit: (generationId: string, content: string, comment?: string | null) =>
			editMutation.mutateAsync({ generationId, content, comment }),
		approve: (generationId: string, comment?: string | null) =>
			approveMutation.mutateAsync({ generationId, comment }),
		reject: (generationId: string, comment?: string | null) =>
			rejectMutation.mutateAsync({ generationId, comment }),
		retry: (generationId: string) => retryMutation.mutateAsync(generationId),
		cancel: cancelMutation.mutate,
		isCancelling: cancelMutation.isLoading,
		isEditing: editMutation.isLoading,
		isApproving: approveMutation.isLoading,
		isRejecting: rejectMutation.isLoading,
		isRetrying: retryMutation.isLoading,
	};
};
