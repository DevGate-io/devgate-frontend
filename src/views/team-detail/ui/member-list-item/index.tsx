'use client';

import { ActionIcon, Select } from '@mantine/core';
import { IconTrash } from '@tabler/icons-react';
import Link from 'next/link';
import type { FC } from 'react';
import type { TeamMemberType } from '@/entities/team';
import { pageConfig } from '@/shared/config/page.config';
import {
	TEAM_DETAIL_LABELS,
	TEAM_ROLE_OPTIONS,
} from '@/views/team-detail/constants';
import { useMemberListItem } from '@/views/team-detail/hooks/use-member-list-item';
import { getNameInitials } from '@/views/team-detail/lib/get-name-initials';
import css from './index.module.css';

type MemberListItemProps = {
	member: TeamMemberType;
	teamId: string;
};

export const MemberListItem: FC<MemberListItemProps> = ({ member, teamId }) => {
	const { state, handlers } = useMemberListItem(member, teamId);

	return (
		<li className={css.item}>
			<span className={css.avatar} aria-hidden='true'>
				{getNameInitials(member.userName)}
			</span>
			<div className={css.identity}>
				<Link className={css.name} href={pageConfig.users.user(member.userId)}>
					{member.userName}
				</Link>
				{member.userEmail && (
					<span className={css.email}>{member.userEmail}</span>
				)}
			</div>
			<Select
				value={member.role}
				onChange={handlers.handleRoleChange}
				data={TEAM_ROLE_OPTIONS}
				size='xs'
				variant='unstyled'
				className={css.roleSelect}
				comboboxProps={{ withinPortal: false }}
				aria-label={TEAM_DETAIL_LABELS.roleLabel}
				disabled={state.isUpdatingRole}
			/>
			<ActionIcon
				variant='subtle'
				color='danger'
				size='sm'
				aria-label={TEAM_DETAIL_LABELS.removeMember}
				onClick={handlers.handleRemove}
				loading={state.isRemoving}
			>
				<IconTrash aria-hidden='true' size={14} />
			</ActionIcon>
		</li>
	);
};
