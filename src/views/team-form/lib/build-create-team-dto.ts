import type { CreateTeamDtoType } from '@/shared/api/teams/create-team';
import type { TeamFormStateType } from '@/views/team-form/types';

const trimOrUndefined = (value: string): string | undefined => {
	const trimmed = value.trim();
	return trimmed.length > 0 ? trimmed : undefined;
};

export const buildCreateTeamDto = (
	state: TeamFormStateType,
): CreateTeamDtoType => {
	return {
		name: state.name.trim(),
		slug: state.slug.trim(),
		description: trimOrUndefined(state.description),
	};
};
