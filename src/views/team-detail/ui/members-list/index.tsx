'use client';

import { Button } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import type { FC } from 'react';
import type { TeamMemberType } from '@/entities/team';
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

	if (members.length === 0) {
		return (
			<section className={css.root}>
				<div className={css.header}>
					<h2 className={css.title}>{TEAM_DETAIL_LABELS.membersTitle}</h2>
					<Button size='compact-sm' onClick={open}>
						{TEAM_DETAIL_LABELS.addMember}
					</Button>
				</div>
				<p className={css.empty}>{TEAM_DETAIL_LABELS.membersEmpty}</p>
				<AddMemberForm teamId={teamId} opened={addOpened} onClose={close} />
			</section>
		);
	}

	const sorted = [...members].sort(
		(a, b) => ROLE_ORDER[a.role] - ROLE_ORDER[b.role],
	);

	return (
		<section className={css.root}>
			<div className={css.header}>
				<h2 className={css.title}>{TEAM_DETAIL_LABELS.membersTitle}</h2>
				<Button size='sm' onClick={open}>
					{TEAM_DETAIL_LABELS.addMember}
				</Button>
			</div>
			<ul className={css.list}>
				{sorted.map((member) => (
					<MemberListItem key={member.id} member={member} teamId={teamId} />
				))}
			</ul>

			<AddMemberForm teamId={teamId} opened={addOpened} onClose={close} />
		</section>
	);
};
