import type { ServiceEnvironmentType, ServiceHealth } from '@/entities/service';

export type ServicesFiltersType = {
	search?: string;
	tags?: string[];
	health?: ServiceHealth;
	ownerTeamId?: string;
	projectId?: string;
};

export type CreateServiceDtoType = {
	name: string;
	slug: string;
	description?: string;
	language?: string;
	ownerTeamId: string;
	projectId: string;
	repoUrl?: string;
	pipelineUrl?: string;
	docsUrl?: string;
	tags: string[];
	environments: ServiceEnvironmentType[];
};

export type UpdateServiceDtoType = CreateServiceDtoType;
