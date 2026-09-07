import type { ServiceEnvironmentName } from '@/entities/service';
import type { BaseFormFieldsType } from '@/shared/types/form';

export type ServiceFormStateType = BaseFormFieldsType & {
	language: string;
	ownerTeamId: string;
	projectId: string;
	repoUrl: string;
	pipelineUrl: string;
	docsUrl: string;
	tags: string[];
	environmentNames: ServiceEnvironmentName[];
};
