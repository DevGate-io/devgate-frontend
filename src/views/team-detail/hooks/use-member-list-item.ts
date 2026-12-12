'use client';

import { notifications } from '@mantine/notifications';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from 'react-query';
import type { TeamMemberType, TeamRole } from '@/entities/team';
import { TEAM_QUERY_KEYS } from '@/shared/api/teams/query-keys';
import { removeTeamMember } from '@/shared/api/teams/remove-team-member';
import { updateTeamMemberRole } from '@/shared/api/teams/update-team-member-role';
import { formatLabel } from '@/shared/lib/format-label';
import { TEAM_DETAIL_LABELS } from '@/views/team-detail/constants';

export const useMemberListItem = (member: TeamMemberType, teamId: string) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	const deleteMutation = useMutation(
		() => removeTeamMember(teamId, member.id),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: TEAM_DETAIL_LABELS.memberRemovedTitle,
					message: formatLabel(TEAM_DETAIL_LABELS.memberRemovedMessage, {
						name: member.userName,
					}),
				});
				await queryClient.invalidateQueries([TEAM_QUERY_KEYS.DETAIL, teamId]);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: TEAM_DETAIL_LABELS.memberRemoveErrorTitle,
					message:
						error instanceof Error
							? error.message
							: TEAM_DETAIL_LABELS.memberRemoveError,
				});
			},
		},
	);

	const roleMutation = useMutation(
		(role: TeamRole) => updateTeamMemberRole(teamId, member.id, { role }),
		{
			onSuccess: async () => {
				await queryClient.invalidateQueries([TEAM_QUERY_KEYS.DETAIL, teamId]);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: TEAM_DETAIL_LABELS.memberRoleUpdateErrorTitle,
					message:
						error instanceof Error
							? error.message
							: TEAM_DETAIL_LABELS.memberRoleUpdateError,
				});
			},
		},
	);

	const handleRoleChange = (value: string | null) => {
		if (!value) {
			return;
		}

		roleMutation.mutate(value as TeamRole);
	};

	const handleRemove = () => deleteMutation.mutate();

	return {
		state: {
			isRemoving: deleteMutation.isLoading,
			isUpdatingRole: roleMutation.isLoading,
		},
		handlers: { handleRoleChange, handleRemove },
	};
};
