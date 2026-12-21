import type { TeamType } from '@/entities/team';
import type { TeamFormStateType } from '@/views/team-form/types';

export const teamToFormState = (team: TeamType): TeamFormStateType => {
	return {
		name: team.name,
		slug: team.slug,
		description: team.description ?? '',
		departmentId: team.departmentId ?? '',
	};
};
