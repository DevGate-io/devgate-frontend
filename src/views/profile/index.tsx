import type { FC } from 'react';
import type { AuditEventType } from '@/entities/audit-event';
import type { TeamRole, TeamType } from '@/entities/team';
import type { TeamMemberUserType } from '@/entities/user';
import { ProfileHeader } from '@/views/profile/ui/profile-header';
import { UserActivityPanel } from '@/views/profile/ui/user-activity-panel';
import { UserTeamsPanel } from '@/views/profile/ui/user-teams-panel';
import css from './index.module.css';

type ProfileViewProps = {
	user: TeamMemberUserType;
	teams: Array<{ team: TeamType; role: TeamRole }>;
	events: AuditEventType[];
	isCurrentUser: boolean;
	canManage: boolean;
};

export const ProfileView: FC<ProfileViewProps> = ({
	user,
	teams,
	events,
	isCurrentUser,
	canManage,
}) => {
	return (
		<div className={css.root}>
			<ProfileHeader
				user={user}
				isCurrentUser={isCurrentUser}
				canManage={canManage}
			/>

			<div className={css.grid}>
				<UserTeamsPanel teams={teams} isCurrentUser={isCurrentUser} />
				<UserActivityPanel events={events} isCurrentUser={isCurrentUser} />
			</div>
		</div>
	);
};
