import type { TeamRole } from '@/entities/team';

export type AddTeamMemberDtoType = {
	userId: string;
	role: TeamRole;
};

export type CreateTeamDtoType = {
	name: string;
	slug: string;
	description?: string;
	departmentId: string;
};

export type TeamsFiltersType = {
	search?: string;
};

export type UpdateTeamDtoType = Partial<CreateTeamDtoType>;

export type UpdateTeamMemberRoleDtoType = {
	role: TeamRole;
};
