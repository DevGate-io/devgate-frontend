import { buildCreateTeamDto } from '@/views/team-form/lib/build-create-team-dto';
import type { TeamFormStateType } from '@/views/team-form/types';

export const buildUpdateTeamDto = (state: TeamFormStateType) =>
	buildCreateTeamDto(state);
