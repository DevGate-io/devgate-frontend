'use client';

import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import type { TeamType } from '@/entities/team';
import { TEAM_QUERY_KEYS } from '@/shared/api/teams/query-keys';
import { teamsRepository } from '@/shared/api/teams/repository';
import { pageConfig } from '@/shared/config/page.config';
import { formatLabel } from '@/shared/lib/format-label';
import { TEAM_DETAIL_LABELS } from '@/views/team-detail/constants';

export const useTeamHeaderSection = (team: TeamType) => {
	const router = useRouter();
	const queryClient = useQueryClient();
	const [deleteOpened, { open: openDelete, close: closeDelete }] =
		useDisclosure(false);

	const deleteMutation = useMutation(() => teamsRepository.delete(team.id), {
		onSuccess: async () => {
			notifications.show({
				color: 'green',
				title: TEAM_DETAIL_LABELS.deleteSuccessTitle,
				message: TEAM_DETAIL_LABELS.deleteSuccessMessage,
			});
			await queryClient.invalidateQueries([TEAM_QUERY_KEYS.LIST]);
			router.push(pageConfig.teams.list);
			router.refresh();
		},
		onError: (error) => {
			notifications.show({
				color: 'danger',
				title: TEAM_DETAIL_LABELS.deleteErrorTitle,
				message:
					error instanceof Error
						? error.message
						: TEAM_DETAIL_LABELS.deleteError,
			});
		},
	});

	return {
		handlers: {
			handleEdit: () => router.push(pageConfig.teams.teamEdit(team.id)),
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
				TEAM_DETAIL_LABELS.deleteConfirmMessage,
				{ name: team.name },
			),
		},
	};
};
