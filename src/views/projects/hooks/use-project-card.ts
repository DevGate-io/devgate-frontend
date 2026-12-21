'use client';

import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import type { ProjectType } from '@/entities/project';
import type { TeamType } from '@/entities/team';
import { PROJECT_QUERY_KEYS } from '@/shared/api/projects/query-keys';
import { projectsRepository } from '@/shared/api/projects/repository';
import { pageConfig } from '@/shared/config/page.config';
import { formatDate } from '@/shared/lib/format-date';
import { formatLabel } from '@/shared/lib/format-label';
import {
	formatRussianCount,
	RUSSIAN_PLURAL_FORMS,
} from '@/shared/lib/format-russian-count';
import { PROJECTS_LABELS } from '@/views/projects/constants';

type UseProjectCardParams = {
	project: ProjectType;
	team: TeamType | undefined;
	servicesCount: number;
};

export const useProjectCard = ({
	project,
	team,
	servicesCount,
}: UseProjectCardParams) => {
	const router = useRouter();
	const queryClient = useQueryClient();
	const [deleteOpened, { open, close }] = useDisclosure(false);

	const deleteMutation = useMutation(
		() => projectsRepository.delete(project.id),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: PROJECTS_LABELS.deleteSuccessTitle,
					message: PROJECTS_LABELS.deleteSuccessMessage,
				});
				await queryClient.invalidateQueries([PROJECT_QUERY_KEYS.LIST]);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: PROJECTS_LABELS.deleteErrorTitle,
					message:
						error instanceof Error
							? error.message
							: PROJECTS_LABELS.deleteError,
				});
			},
		},
	);

	const handleEdit = () =>
		router.push(pageConfig.projects.projectEdit(project.id));

	const handleOpenDelete = open;
	const handleCloseDelete = close;

	const handleConfirmDelete = () => {
		close();
		deleteMutation.mutate();
	};

	return {
		state: {
			deleteOpened,
			isDeleting: deleteMutation.isLoading,
			teamLabel: team?.name ?? project.teamId,
			servicesLabel: formatRussianCount(
				servicesCount,
				RUSSIAN_PLURAL_FORMS.services,
			),
			createdDateLabel: formatDate(project.createdAt),
			deleteConfirmMessage: formatLabel(PROJECTS_LABELS.deleteConfirmMessage, {
				name: project.name,
			}),
		},
		handlers: {
			handleEdit,
			handleOpenDelete,
			handleCloseDelete,
			handleConfirmDelete,
		},
	};
};
