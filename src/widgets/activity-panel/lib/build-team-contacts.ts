import type { TeamType } from '@/entities/team';
import type { ContactItemType } from '@/widgets/activity-panel/types';

export const buildTeamContacts = (
	teams: TeamType[],
	userId: string,
): ContactItemType[] => {
	const contacts = new Map<string, { name: string; teams: Set<string> }>();
	const myTeams = teams.filter((team) =>
		team.members.some((member) => member.userId === userId),
	);

	for (const team of myTeams) {
		for (const member of team.members) {
			if (member.userId === userId) {
				continue;
			}
			const contact = contacts.get(member.userId);
			if (contact) {
				contact.teams.add(team.name);
			} else {
				contacts.set(member.userId, {
					name: member.userName.trim() || member.userEmail,
					teams: new Set([team.name]),
				});
			}
		}
	}

	return Array.from(contacts, ([id, contact]) => ({
		id,
		name: contact.name,
		teamNames: Array.from(contact.teams).sort().join(', '),
	})).sort((first, second) => first.name.localeCompare(second.name, 'ru'));
};
