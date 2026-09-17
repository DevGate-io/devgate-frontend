import type { AuditEventType } from '@/entities/audit-event';
import type { TeamRole, TeamType } from '@/entities/team';
import { getAuditEvents } from '@/shared/api/audit/get-audit-events.server';
import { getTeams } from '@/shared/api/teams/get-teams.server';

const ACTIVITY_LIMIT = 5;

export type TeamMembershipType = {
	team: TeamType;
	role: TeamRole;
};

export type UserProfileDataType = {
	teams: TeamMembershipType[];
	events: AuditEventType[];
};

export const loadUserProfileData = async (
	userId: string,
): Promise<UserProfileDataType> => {
	const [allTeams, actorEvents] = await Promise.all([
		getTeams(),
		getAuditEvents({ actorIds: [userId] }),
	]);

	const teams: TeamMembershipType[] = [];

	for (const team of allTeams) {
		const membership = team.members.find((member) => member.userId === userId);

		if (membership) {
			teams.push({ team, role: membership.role });
		}
	}

	const events = actorEvents.slice(0, ACTIVITY_LIMIT);

	return { teams, events };
};
