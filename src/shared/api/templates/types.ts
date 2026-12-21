import type { ServiceType } from '@/entities/service';

export type TemplatesFiltersType = {
	search?: string;
};

export type CreateTemplateDtoType = {
	name: string;
	slug: string;
	description?: string;
	tags: string[];
	integrationId: string;
	templateOwner: string;
	templateRepo: string;
};

export type RunTemplateDtoType = {
	newRepoName: string;
	private: boolean;
	description?: string;
	ownerTeamId: string;
	projectId: string;
};

export type RunTemplateResponseType = {
	service: ServiceType;
};

export type UpdateTemplateDtoType = CreateTemplateDtoType;
