export enum SummaryTargetType {
	PLATFORM = 'platform',
	SERVICE = 'service',
	TEAM = 'team',
	PROJECT = 'project',
}

export enum SummaryStatus {
	PENDING = 'pending',
	RUNNING = 'running',
	DONE = 'done',
	EMPTY = 'empty',
	FAILED = 'failed',
}

export type SummaryLlmUsageType = {
	used?: boolean;
	cached?: boolean;
	model?: string;
	reason?: string;
	error?: string;
};

export type SummarySourcesType = {
	llm?: SummaryLlmUsageType;
	notes?: string[];
	error?: string;
	integrationsUnmatched?: Array<{ service?: string; repo?: string }>;
	[source: string]: unknown;
};

export type SummaryType = {
	id: string;
	targetType: SummaryTargetType;
	targetId: string;
	periodStart: string;
	periodEnd: string;
	createdBy: string;
	content: string;
	sources: SummarySourcesType | null;
	status: SummaryStatus;
	createdAt: string;
};

export type SummaryTargetOptionType = {
	id: string;
	label: string;
};
