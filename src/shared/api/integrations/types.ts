import type {
	IntegrationKind,
	IntegrationStatus,
	IntegrationType,
} from '@/entities/integration';

export type ConnectIntegrationResponseType = {
	integration: IntegrationType;
	webhookUrl: string | null;
	webhookSecret: string | null;
};

export type CreateIntegrationDtoType = {
	name: string;
	provider: string;
	kind: IntegrationKind;
	status: IntegrationStatus;
	description: string;
	configUrl?: string;
	docsUrl?: string;
};

export type IntegrationRepositoryType = {
	name: string;
	fullName: string;
	private: boolean;
	htmlUrl: string;
	description?: string;
	defaultBranch: string;
	updatedAt?: string;
	isTemplate: boolean;
};

export type UpdateIntegrationDtoType = CreateIntegrationDtoType;
