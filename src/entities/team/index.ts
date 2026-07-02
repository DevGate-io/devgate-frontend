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
	organizationId: string;
	name: string;
	slug: string;
	description?: string;
	members: TeamMemberType[];
	createdAt: string;
};
