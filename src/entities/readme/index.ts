export type ReadmeTriggerMode = 'every_push' | 'relevant_changes' | 'manual';

export type ReadmeCommitMode = 'direct' | 'pull_request';

export type ReadmeGenerationStatus =
	| 'queued'
	| 'running'
	| 'succeeded'
	| 'failed'
	| 'skipped'
	| 'cancelled';

export type ReadmeCommitStatus =
	| 'none'
	| 'pending'
	| 'committed'
	| 'failed'
	| 'skipped';

export type ReadmeReviewStatus =
	| 'none'
	| 'pending'
	| 'approved'
	| 'rejected'
	| 'superseded';

export type ReadmeProviderKind = 'ollama' | 'openai' | 'anthropic';

export type ReadmeTemplateSummaryType = {
	id: string;
	name: string;
	isDefault: boolean;
	language: string;
};

export type ReadmeTemplateType = ReadmeTemplateSummaryType & {
	description: string | null;
	content: string;
	requiredSections: string[];
	isActive: boolean;
	createdAt: string;
	updatedAt: string;
};

export type ReadmeProviderSummaryType = {
	id: string;
	name: string;
	kind: ReadmeProviderKind;
	model: string;
	models: string[];
	isDefault: boolean;
	hasApiKey: boolean;
};

export type ReadmeProviderType = ReadmeProviderSummaryType & {
	baseUrl: string;
	apiKeyMasked: string | null;
	apiKeyHeader: string | null;
	chatPath: string | null;
	isActive: boolean;
	createdAt: string;
	updatedAt: string;
};

export type ReadmeGenerationSummaryType = {
	id: string;
	version: number;
	trigger: string;
	status: ReadmeGenerationStatus;
	reviewStatus: ReadmeReviewStatus;
	commitStatus: ReadmeCommitStatus;
	commitSha: string | null;
	commitUrl: string | null;
	createdAt: string;
};

export type ReadmeGenerationType = ReadmeGenerationSummaryType & {
	createdBy: string;
	serviceId: string;
	branch: string;
	provider: Record<string, unknown> | null;
	content: string | null;
	originalContent: string | null;
	diff: string | null;
	reviewStatus: ReadmeReviewStatus;
	reviewedBy: string | null;
	reviewedAt: string | null;
	reviewComment: string | null;
	editedBy: string | null;
	editedAt: string | null;
	sourceSha: string | null;
	skipReason: string | null;
	error: string | null;
	sources: Record<string, unknown> | null;
	startedAt: string | null;
	finishedAt: string | null;
};

export type ReadmeGenerationEventLevel = 'info' | 'warning' | 'error';

export type ReadmeGenerationEventType = {
	id: string;
	createdAt: string;
	level: ReadmeGenerationEventLevel;
	code: string;
	stage: string | null;
	message: string | null;
	details: Record<string, unknown> | null;
};

export type ReadmeSettingsType = {
	serviceId: string;
	configured: boolean;
	enabled: boolean;
	integrationId: string | null;
	repoFullName: string | null;
	branch: string;
	outputPath: string;
	reviewRequired: boolean;
	autoCommit: boolean;
	commitMode: ReadmeCommitMode;
	commitMarker: string;
	skipCi: boolean;
	triggerMode: ReadmeTriggerMode;
	cooldownSeconds: number;
	template: ReadmeTemplateSummaryType | null;
	provider: ReadmeProviderSummaryType | null;
	model: string | null;
	lastGeneration: ReadmeGenerationSummaryType | null;
	lastGeneratedAt: string | null;
};

export type CurrentReadmeType = {
	serviceId: string;
	generationId: string;
	version: number;
	content: string;
	commitStatus: ReadmeCommitStatus;
	commitSha: string | null;
	commitUrl: string | null;
	updatedAt: string;
};

export type ReadmePushEventTargetType = {
	serviceId: string;
	settingsId: string;
	status: string;
	reason: string | null;
	generationId: string | null;
};

export type ReadmePushEventType = {
	id: string;
	deliveryId: string | null;
	integrationId: string;
	repoFullName: string;
	ref: string;
	branch: string;
	beforeSha: string | null;
	afterSha: string;
	pusher: string | null;
	sender: string | null;
	createdAt: string;
	targets: ReadmePushEventTargetType[];
};
