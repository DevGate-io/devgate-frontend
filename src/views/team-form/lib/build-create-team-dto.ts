import type { CreateTeamDtoType } from '@/shared/api/teams/types';
import { trimOrUndefined } from '@/shared/lib/form-validators';
import type { TeamFormStateType } from '@/views/team-form/types';

export const buildCreateTeamDto = (
	state: TeamFormStateType,
): CreateTeamDtoType => {
	return {
		name: state.name.trim(),
		slug: state.slug.trim(),
		description: trimOrUndefined(state.description),
		departmentId: state.departmentId,
	};
};
