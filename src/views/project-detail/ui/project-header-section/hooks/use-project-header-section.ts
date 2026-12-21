'use client';

import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import type { ProjectType } from '@/entities/project';
import { PROJECT_QUERY_KEYS } from '@/shared/api/projects/query-keys';
import { projectsRepository } from '@/shared/api/projects/repository';
import { pageConfig } from '@/shared/config/page.config';
import { formatLabel } from '@/shared/lib/format-label';
import { PROJECT_DETAIL_LABELS } from '@/views/project-detail/constants';

export const useProjectHeaderSection = (project: ProjectType) => {
	const router = useRouter();
	const queryClient = useQueryClient();
	const [deleteOpened, { open: openDelete, close: closeDelete }] =
		useDisclosure(false);

	const deleteMutation = useMutation(
		() => projectsRepository.delete(project.id),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: PROJECT_DETAIL_LABELS.deleteSuccessTitle,
					message: PROJECT_DETAIL_LABELS.deleteSuccessMessage,
				});
				await queryClient.invalidateQueries([PROJECT_QUERY_KEYS.LIST]);
				router.push(pageConfig.projects.list);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: PROJECT_DETAIL_LABELS.deleteErrorTitle,
					message:
						error instanceof Error
							? error.message
							: PROJECT_DETAIL_LABELS.deleteError,
				});
			},
		},
	);

	return {
		handlers: {
			handleEdit: () =>
				router.push(pageConfig.projects.projectEdit(project.id)),
			handleOpenDelete: openDelete,
			handleCloseDelete: closeDelete,
			handleConfirmDelete: () => {
				closeDelete();
				deleteMutation.mutate();
			},
		},
		state: {
			isLoading: deleteMutation.isLoading,
			deleteOpened,
			deleteConfirmMessage: formatLabel(
				PROJECT_DETAIL_LABELS.deleteConfirmMessage,
				{ name: project.name },
			),
		},
	};
};
