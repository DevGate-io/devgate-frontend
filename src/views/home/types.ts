import type { ServiceHealth } from '@/entities/service';

export type HealthToneType = 'mint' | 'sky' | 'peach' | 'danger';

export type KpiToneType = 'lavender' | 'sky' | 'mint' | 'peach';

export type KpiIconType = 'cube' | 'gitBranch' | 'warning' | 'rocketLaunch';

export type KpiDeltaDirectionType = 'up' | 'down';

export type HomeKpiIdType = 'services' | 'pipelines' | 'risk' | 'templates';

export type HomePeriodIdType = '24h' | '7d' | '30d';

export type HomePeriodType = {
	id: HomePeriodIdType;
	label: string;
	windowMs: number;
	bucketCount: number;
	bucketMs: number;
};

export type HomeKpiType = {
	id: HomeKpiIdType;
	label: string;
	value: string;
	delta: string;
	positive: boolean;
	/** Arrow direction for numeric change deltas; null for textual/ratio deltas and ±0. */
	direction: KpiDeltaDirectionType | null;
	tone: KpiToneType;
	icon: KpiIconType;
	trend: number[];
};

export type TopServiceType = {
	id: string;
	name: string;
	initials: string;
	ownerTeamId: string;
	ownerTeamName: string;
	health: ServiceHealth;
	activity: number;
	usagePercent: number;
};

export type UptimeStatusType = 'ok' | 'warn' | 'down' | 'none';

export type EnvironmentSummaryType = {
	id: string;
	name: string;
	servicesCount: number;
	healthyCount: number;
	tone: HealthToneType;
	uptime: UptimeStatusType[];
};

export type HomeDataType = {
	kpis: HomeKpiType[];
	topServices: TopServiceType[];
	environments: EnvironmentSummaryType[];
};
