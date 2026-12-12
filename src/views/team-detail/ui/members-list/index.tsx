'use client';

import { Button } from '@mantine/core';
import type { FC } from 'react';
import type { TeamMemberType } from '@/entities/team';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { EmptyState } from '@/shared/ui/empty-state';
import { TEAM_DETAIL_LABELS } from '@/views/team-detail/constants';
import { useMembersList } from '@/views/team-detail/hooks/use-members-list';
import { MemberListItem } from '@/views/team-detail/ui/member-list-item';
import { AddMemberForm } from '@/views/team-detail/ui/members-list/ui/add-member-form';
import css from './index.module.css';

type MembersListProps = {
	teamId: string;
	members: TeamMemberType[];
};

export const MembersList: FC<MembersListProps> = ({ teamId, members }) => {
	const { state, handlers } = useMembersList(members);

	return (
		<section className={css.root}>
			<div className={css.header}>
				<h2 className={css.title}>{TEAM_DETAIL_LABELS.membersTitle}</h2>
				<Button size='compact-sm' onClick={handlers.openAdd}>
					{TEAM_DETAIL_LABELS.addMember}
				</Button>
			</div>

			<ContentBuilder
				data={state.members}
				empty={
					<EmptyState
						variant='inline'
						title={TEAM_DETAIL_LABELS.membersEmpty}
					/>
				}
			>
				{(items) => (
					<ul className={css.list}>
						{items.map((member) => (
							<MemberListItem key={member.id} member={member} teamId={teamId} />
						))}
					</ul>
				)}
			</ContentBuilder>

			<AddMemberForm
				teamId={teamId}
				opened={state.addOpened}
				onClose={handlers.closeAdd}
			/>
		</section>
	);
};
