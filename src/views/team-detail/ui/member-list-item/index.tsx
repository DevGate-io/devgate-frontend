'use client';

import { ActionIcon, Select } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconTrash } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import type { FC } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import { TeamRole, type TeamMemberType } from '@/entities/team';
import { removeTeamMember } from '@/shared/api/teams/remove-team-member';
import { updateTeamMemberRole } from '@/shared/api/teams/update-team-member-role';
import { TEAM_QUERY_KEYS } from '@/shared/api/teams/query-keys';
import {
	ROLE_COLOR,
	ROLE_LABEL,
	TEAM_DETAIL_LABELS,
} from '@/views/team-detail/constants';
import { getNameInitials } from '@/views/team-detail/lib/get-name-initials';
import css from './index.module.css';

const ROLE_OPTIONS = [
	{ value: TeamRole.MEMBER, label: ROLE_LABEL[TeamRole.MEMBER] },
	{ value: TeamRole.MAINTAINER, label: ROLE_LABEL[TeamRole.MAINTAINER] },
	{ value: TeamRole.OWNER, label: ROLE_LABEL[TeamRole.OWNER] },
];

type MemberListItemProps = {
	member: TeamMemberType;
	teamId: string;
};

export const MemberListItem: FC<MemberListItemProps> = ({ member, teamId }) => {
	const router = useRouter();
	const queryClient = useQueryClient();

	const deleteMutation = useMutation(
		() => removeTeamMember(teamId, member.id),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: TEAM_DETAIL_LABELS.memberRemovedTitle,
					message: TEAM_DETAIL_LABELS.memberRemovedMessage.replace(
						'{name}',
						member.userName,
					),
				});
				await queryClient.invalidateQueries([TEAM_QUERY_KEYS.DETAIL, teamId]);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'red',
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
		(role: TeamRole) =>
			updateTeamMemberRole(teamId, member.id, { role }),
		{
			onSuccess: async () => {
				await queryClient.invalidateQueries([TEAM_QUERY_KEYS.DETAIL, teamId]);
				router.refresh();
			},
			onError: (error) => {
				notifications.show({
					color: 'red',
					title: 'Не удалось изменить роль',
					message:
						error instanceof Error
							? error.message
							: 'Попробуйте ещё раз.',
				});
			},
		},
	);

	return (
		<li className={css.item}>
			<span className={css.avatar} aria-hidden='true'>
				{getNameInitials(member.userName)}
			</span>
			<div className={css.identity}>
				<span className={css.name}>{member.userName}</span>
				{member.userEmail && (
					<span className={css.email}>{member.userEmail}</span>
				)}
			</div>
			<Select
				value={member.role}
				onChange={(value) => {
					if (value) roleMutation.mutate(value as TeamRole);
				}}
				data={ROLE_OPTIONS}
				size='xs'
				variant='unstyled'
				className={css.roleSelect}
				comboboxProps={{ withinPortal: false }}
				aria-label={TEAM_DETAIL_LABELS.roleLabel}
			/>
			<ActionIcon
				variant='subtle'
				color='red'
				size='sm'
				aria-label={TEAM_DETAIL_LABELS.removeMember}
				onClick={() => deleteMutation.mutate()}
				loading={deleteMutation.isLoading}
			>
				<IconTrash aria-hidden='true' size={14} />
			</ActionIcon>
		</li>
	);
};
