export enum TeamRole {
	OWNER = 'OWNER',
	MAINTAINER = 'MAINTAINER',
	MEMBER = 'MEMBER',
}

export type TeamMemberType = {
	id: string;
	userId: string;
	userEmail: string;
	userName: string;
	joinedAt: string;
	role: TeamRole;
};

export type TeamType = {
	id: string;
	departmentId: string | null;
	name: string;
	slug: string;
	description?: string;
	members: TeamMemberType[];
	createdAt: string;
};

export const TEAM_DEPARTMENT_LABELS = {
	label: 'Отдел',
	unassigned: 'Не назначен',
	unavailable: 'Отдел недоступен',
} as const;

export const getTeamDepartmentLabel = (
	departmentId: TeamType['departmentId'],
	departmentName?: string,
) =>
	departmentId
		? (departmentName ?? TEAM_DEPARTMENT_LABELS.unavailable)
		: TEAM_DEPARTMENT_LABELS.unassigned;
