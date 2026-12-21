'use client';

import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import { TeamRole, type TeamType } from '@/entities/team';
import { TEAM_QUERY_KEYS } from '@/shared/api/teams/query-keys';
import { teamsRepository } from '@/shared/api/teams/repository';
import { pageConfig } from '@/shared/config/page.config';
import { formatDate } from '@/shared/lib/format-date';
import { formatLabel } from '@/shared/lib/format-label';
import {
	formatRussianCount,
	RUSSIAN_PLURAL_FORMS,
} from '@/shared/lib/format-russian-count';
import { TEAMS_LABELS } from '@/views/teams/constants';

export const useTeamCard = (team: TeamType, servicesCount: number) => {
	const router = useRouter();
	const queryClient = useQueryClient();
	const [deleteOpened, { open, close }] = useDisclosure(false);

	const deleteMutation = useMutation(() => teamsRepository.delete(team.id), {
		onSuccess: async () => {
			notifications.show({
				color: 'green',
				title: TEAMS_LABELS.deleteSuccessTitle,
				message: TEAMS_LABELS.deleteSuccessMessage,
			});
			await queryClient.invalidateQueries([TEAM_QUERY_KEYS.LIST]);
			router.refresh();
		},
		onError: (error) => {
			notifications.show({
				color: 'danger',
				title: TEAMS_LABELS.deleteErrorTitle,
				message:
					error instanceof Error ? error.message : TEAMS_LABELS.deleteError,
			});
		},
	});

	const handleEdit = () => router.push(pageConfig.teams.teamEdit(team.id));

	const handleOpenDelete = open;
	const handleCloseDelete = close;

	const handleConfirmDelete = () => {
		close();
		deleteMutation.mutate();
	};

	const ownersCount = team.members.filter(
		(member) => member.role === TeamRole.OWNER,
	).length;

	return {
		state: {
			deleteOpened,
			isDeleting: deleteMutation.isLoading,
			ownersCount,
			membersLabel: formatRussianCount(
				team.members.length,
				RUSSIAN_PLURAL_FORMS.members,
			),
			servicesLabel: formatRussianCount(
				servicesCount,
				RUSSIAN_PLURAL_FORMS.services,
			),
			createdDateLabel: formatDate(team.createdAt),
			deleteConfirmMessage: formatLabel(TEAMS_LABELS.deleteConfirmMessage, {
				name: team.name,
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
