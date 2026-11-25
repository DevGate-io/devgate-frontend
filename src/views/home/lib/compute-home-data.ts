import { AuditAction, type AuditEventType } from '@/entities/audit-event';
import { ServiceHealth, type ServiceType } from '@/entities/service';
import type { TeamType } from '@/entities/team';
import {
	ENVIRONMENT_LABELS,
	ENVIRONMENT_ORDER,
	HOME_KPI_DELTA_LABELS,
	HOME_KPI_LABELS,
	UPTIME_DAYS,
} from '@/views/home/constants';
import { buildCumulativeTrend } from '@/views/home/lib/build-cumulative-trend';
import { buildMockTrend } from '@/views/home/lib/build-mock-trend';
import { buildMockUptime } from '@/views/home/lib/build-mock-uptime';
import { buildTopServices } from '@/views/home/lib/build-top-services';
import { formatCount, formatSignedDelta } from '@/views/home/lib/format-count';
import { countPerBucket } from '@/views/home/lib/get-bucket-index';
import { getToneByRatio } from '@/views/home/lib/get-tone-by-ratio';
import type {
	EnvironmentSummaryType,
	HealthToneType,
	HomeDataType,
	HomeKpiType,
	HomePeriodType,
	KpiDeltaDirectionType,
	UptimeStatusType,
} from '@/views/home/types';

const MIN_CI_COVERAGE_RATIO = 0.5;

const TONE_TO_UPTIME_STATUS: Record<HealthToneType, UptimeStatusType> = {
	mint: 'ok',
	peach: 'warn',
	danger: 'down',
	sky: 'none',
};

const getEventTimes = (
	events: AuditEventType[],
	action: AuditAction,
): number[] =>
	events
		.filter((event) => event.action === action)
		.map((event) => Date.parse(event.createdAt))
		.filter(Number.isFinite);

const sum = (values: number[]): number =>
	values.reduce((total, value) => total + value, 0);

const getDirection = (change: number): KpiDeltaDirectionType | null => {
	if (change > 0) return 'up';
	if (change < 0) return 'down';
	return null;
};

const buildChangeDelta = (
	change: number,
): Pick<HomeKpiType, 'delta' | 'positive' | 'direction'> => ({
	delta: formatSignedDelta(change),
	positive: change >= 0,
	direction: getDirection(change),
});

const buildKpis = (
	services: ServiceType[],
	events: AuditEventType[],
	now: number,
	period: HomePeriodType,
): HomeKpiType[] => {
	const createdPerBucket = countPerBucket(
		getEventTimes(events, AuditAction.SERVICE_CREATED),
		now,
		period,
	);
	const deletedPerBucket = countPerBucket(
		getEventTimes(events, AuditAction.SERVICE_DELETED),
		now,
		period,
	);
	const netPerBucket = createdPerBucket.map(
		(created, index) => created - deletedPerBucket[index],
	);

	const templateTimes = getEventTimes(events, AuditAction.TEMPLATE_USED);
	const templatesPerBucket = countPerBucket(templateTimes, now, period);
	const templatesCurrent = sum(templatesPerBucket);
	const templatesPrevious = templateTimes.filter((time) => {
		const age = now - time;
		return age >= period.windowMs && age < period.windowMs * 2;
	}).length;

	const withPipeline = services.filter((service) => !!service.pipelineUrl);
	const ciCoverage = withPipeline.length / Math.max(services.length, 1);

	const atRisk = services.filter(
		(service) =>
			service.health === ServiceHealth.DEGRADED ||
			service.health === ServiceHealth.DOWN,
	).length;

	return [
		{
			id: 'services',
			label: HOME_KPI_LABELS.services,
			value: formatCount(services.length),
			...buildChangeDelta(sum(netPerBucket)),
			tone: 'lavender',
			icon: 'cube',
			trend: buildCumulativeTrend(services.length, netPerBucket),
		},
		{
			id: 'pipelines',
			label: HOME_KPI_LABELS.pipelines,
			value: formatCount(withPipeline.length),
			delta: HOME_KPI_DELTA_LABELS.ciCoverage(Math.round(ciCoverage * 100)),
			positive: ciCoverage >= MIN_CI_COVERAGE_RATIO,
			direction: null,
			tone: 'sky',
			icon: 'gitBranch',
			// TODO(mock-data): no CI coverage history in the API — mocked trend.
			trend: buildMockTrend(
				`pipelines-${period.id}`,
				withPipeline.length,
				period.bucketCount,
			),
		},
		{
			id: 'risk',
			label: HOME_KPI_LABELS.risk,
			value: formatCount(atRisk),
			delta:
				atRisk === 0
					? HOME_KPI_DELTA_LABELS.noIncidents
					: HOME_KPI_DELTA_LABELS.needsAttention,
			positive: atRisk === 0,
			direction: null,
			tone: 'peach',
			icon: 'warning',
			// TODO(mock-data): no service health history in the API — mocked trend.
			trend: buildMockTrend(`risk-${period.id}`, atRisk, period.bucketCount),
		},
		{
			id: 'templates',
			label: HOME_KPI_LABELS.templates,
			value: formatCount(templatesCurrent),
			...buildChangeDelta(templatesCurrent - templatesPrevious),
			tone: 'mint',
			icon: 'rocketLaunch',
			trend: templatesPerBucket,
		},
	];
};

const buildEnvironments = (services: ServiceType[]): EnvironmentSummaryType[] =>
	ENVIRONMENT_ORDER.map((envName) => {
		const matching = services.filter((service) =>
			service.environments.some((env) => env.name === envName),
		);
		const healthyCount = matching.filter(
			(service) => service.health === ServiceHealth.HEALTHY,
		).length;
		const ratio = matching.length === 0 ? 0 : healthyCount / matching.length;
		const tone = getToneByRatio(ratio, matching.length);

		return {
			id: envName,
			name: ENVIRONMENT_LABELS[envName],
			servicesCount: matching.length,
			healthyCount,
			tone,
			// TODO(mock-data): no availability history API — mocked strip, only the last tick is real.
			uptime: buildMockUptime(
				envName,
				TONE_TO_UPTIME_STATUS[tone],
				UPTIME_DAYS,
			),
		};
	});

export const computeHomeData = (
	services: ServiceType[],
	events: AuditEventType[],
	teams: TeamType[],
	period: HomePeriodType,
): HomeDataType => {
	const now = Date.now();

	return {
		kpis: buildKpis(services, events, now, period),
		topServices: buildTopServices(services, events, teams, now, period),
		environments: buildEnvironments(services),
	};
};
