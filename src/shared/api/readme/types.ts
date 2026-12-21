import type {
	ReadmeCommitMode,
	ReadmeGenerationSummaryType,
	ReadmeProviderKind,
	ReadmeTriggerMode,
} from '@/entities/readme';

export type ReadmeProviderCreateType = {
	name: string;
	kind: ReadmeProviderKind;
	baseUrl: string;
	model: string;
	models?: string[];
	apiKey: string | null;
	apiKeyHeader?: string | null;
	chatPath?: string | null;
	isDefault: boolean;
};

export type ReadmeTemplateCreateType = {
	name: string;
	description: string | null;
	content: string;
	requiredSections: string[];
	language: string;
	isDefault: boolean;
};

export type DiscoverReadmeModelsType = {
	providerId?: string;
	kind: ReadmeProviderKind;
	baseUrl: string;
	apiKey?: string;
	apiKeyHeader?: string | null;
	clearApiKey: boolean;
};

export type ReadmeGenerationAcceptedType = {
	generationId: string;
	status: string;
	version: number;
};

export type GenerateReadmeType = {
	templateId?: string | null;
	providerId?: string | null;
	model?: string | null;
	force?: boolean;
};

export type ReadmeGenerationsPageType = {
	items: ReadmeGenerationSummaryType[];
	total: number;
};

export type ReadmeGenerationsParamsType = {
	limit: number;
	offset: number;
};

export type ReadmePushEventsFiltersType = {
	repo?: string;
	serviceId?: string;
	status?: string;
};

export type ReadmeProviderTestType = {
	ok: boolean;
	detail: string | null;
};

export type ReadmeGenerationContentUpdateType = {
	content: string;
	comment?: string | null;
};

export type ReadmeProviderUpdateType = {
	name?: string;
	kind?: ReadmeProviderKind;
	baseUrl?: string;
	model?: string;
	models?: string[];
	apiKey?: string;
	apiKeyHeader?: string | null;
	chatPath?: string | null;
	clearApiKey?: boolean;
	isDefault?: boolean;
	isActive?: boolean;
};

export type ReadmeSettingsUpsertType = {
	integrationId: string | null;
	repoFullName: string | null;
	branch: string;
	outputPath: string;
	enabled: boolean;
	reviewRequired: boolean;
	autoCommit: boolean;
	commitMode: ReadmeCommitMode;
	commitMarker: string;
	skipCi: boolean;
	triggerMode: ReadmeTriggerMode;
	cooldownSeconds: number;
	templateId: string | null;
	providerId: string | null;
	model?: string | null;
};

export type ReadmeTemplateUpdateType = {
	name?: string;
	description?: string | null;
	content?: string;
	requiredSections?: string[];
	language?: string;
	isDefault?: boolean;
	isActive?: boolean;
};
