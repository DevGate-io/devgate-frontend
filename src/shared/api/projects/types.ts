export type ProjectsFiltersType = {
	search?: string;
	teamId?: string;
};

export type CreateProjectDtoType = {
	name: string;
	slug: string;
	description?: string;
	teamId: string;
};

export type UpdateProjectDtoType = CreateProjectDtoType;
