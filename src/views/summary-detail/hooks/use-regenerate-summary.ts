'use client';

import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import { SUMMARY_QUERY_KEYS } from '@/shared/api/summaries/query-keys';
import { summariesRepository } from '@/shared/api/summaries/repository';
import { SUMMARY_DETAIL_LABELS } from '@/views/summary-detail/constants';

export const useRegenerateSummary = (id: string) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation(() => summariesRepository.regenerate(id), {
		onSuccess: async () => {
			notifications.show({
				color: 'green',
				title: SUMMARY_DETAIL_LABELS.regenerateSuccessTitle,
				message: SUMMARY_DETAIL_LABELS.regenerateSuccessMessage,
			});
			await queryClient.invalidateQueries([SUMMARY_QUERY_KEYS.DETAIL, id]);
			router.refresh();
		},
		onError: (error) => {
			notifications.show({
				color: 'danger',
				title: SUMMARY_DETAIL_LABELS.regenerateErrorTitle,
				message:
					error instanceof Error
						? error.message
						: SUMMARY_DETAIL_LABELS.regenerateErrorMessage,
			});
		},
	});
};
