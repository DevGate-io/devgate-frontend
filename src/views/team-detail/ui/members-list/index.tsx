'use client';

import { Button } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import type { FC } from 'react';
import type { TeamMemberType } from '@/entities/team';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { EmptyState } from '@/shared/ui/empty-state';
import { ROLE_ORDER, TEAM_DETAIL_LABELS } from '@/views/team-detail/constants';
import { MemberListItem } from '@/views/team-detail/ui/member-list-item';
import { AddMemberForm } from '@/views/team-detail/ui/members-list/ui/add-member-form';
import css from './index.module.css';

type MembersListProps = {
	teamId: string;
	members: TeamMemberType[];
};

export const MembersList: FC<MembersListProps> = ({ teamId, members }) => {
	const [addOpened, { open, close }] = useDisclosure(false);

	return (
		<section className={css.root}>
			<div className={css.header}>
				<h2 className={css.title}>{TEAM_DETAIL_LABELS.membersTitle}</h2>
				<Button size='compact-sm' onClick={open}>
					{TEAM_DETAIL_LABELS.addMember}
				</Button>
			</div>

			<ContentBuilder
				data={members}
				empty={
					<EmptyState
						variant='inline'
						title={TEAM_DETAIL_LABELS.membersEmpty}
					/>
				}
			>
				{(items) => (
					<ul className={css.list}>
						{[...items]
							.sort((a, b) => ROLE_ORDER[a.role] - ROLE_ORDER[b.role])
							.map((member) => (
								<MemberListItem
									key={member.id}
									member={member}
									teamId={teamId}
								/>
							))}
					</ul>
				)}
			</ContentBuilder>

			<AddMemberForm teamId={teamId} opened={addOpened} onClose={close} />
		</section>
	);
};
