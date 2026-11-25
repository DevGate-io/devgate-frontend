import { ServiceEnvironmentName } from '@/entities/service';
import {
	formatRussianCount,
	RUSSIAN_PLURAL_FORMS,
} from '@/shared/lib/format-russian-count';
import type {
	HealthToneType,
	HomeKpiIdType,
	HomePeriodIdType,
	HomePeriodType,
	UptimeStatusType,
} from '@/views/home/types';

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

export const HOME_PERIOD_PARAM = 'period';

export const DEFAULT_HOME_PERIOD_ID: HomePeriodIdType = '7d';

// Key order is the order of the period switch.
export const HOME_PERIODS: Record<HomePeriodIdType, HomePeriodType> = {
	'24h': {
		id: '24h',
		label: '24 часа',
		windowMs: DAY_MS,
		bucketCount: 24,
		bucketMs: HOUR_MS,
	},
	'7d': {
		id: '7d',
		label: '7 дней',
		windowMs: 7 * DAY_MS,
		bucketCount: 7,
		bucketMs: DAY_MS,
	},
	'30d': {
		id: '30d',
		label: '30 дней',
		windowMs: 30 * DAY_MS,
		bucketCount: 30,
		bucketMs: DAY_MS,
	},
};

export const HOME_LABELS = {
	title: 'Обзор',
	subtitle: (periodLabel: string) =>
		`Состояние платформы за последние ${periodLabel}`,
	periodSwitchLabel: 'Период',
	kpiSectionLabel: 'Ключевые метрики',
	topServicesTitle: 'Самые активные сервисы',
	topServicesSubtitle: (periodLabel: string) =>
		`События за последние ${periodLabel}`,
	topServicesEmpty: (periodLabel: string) =>
		`За последние ${periodLabel} событий по сервисам не было`,
	allServicesLink: 'Все сервисы',
	serviceActivity: (count: number, periodLabel: string) =>
		count === 0
			? `нет активности за последние ${periodLabel}`
			: `${formatRussianCount(count, RUSSIAN_PLURAL_FORMS.events)} за последние ${periodLabel}`,
	environmentsTitle: 'Здоровье по окружениям',
	environmentsSubtitle: 'Доступность за 30 дней',
	environmentHealthy: (healthy: number, total: number) =>
		`${healthy}/${total} здоровы`,
} as const;

export const HOME_KPI_LABELS: Record<HomeKpiIdType, string> = {
	services: 'Сервисы в каталоге',
	pipelines: 'С активным CI',
	risk: 'Сервисов в риске',
	templates: 'Запуски шаблонов',
};

export const HOME_KPI_DELTA_LABELS = {
	ciCoverage: (percent: number) => `покрытие ${percent}%`,
	noIncidents: 'нет инцидентов',
	needsAttention: 'требуют внимания',
} as const;

export const TOP_SERVICES_LIMIT = 5;

export const SPARKLINE_SIZE = {
	width: 92,
	height: 34,
	padding: 3,
} as const;

export const ENVIRONMENT_ORDER: ServiceEnvironmentName[] = [
	ServiceEnvironmentName.PROD,
	ServiceEnvironmentName.STAGE,
	ServiceEnvironmentName.DEV,
];

export const ENVIRONMENT_LABELS: Record<ServiceEnvironmentName, string> = {
	[ServiceEnvironmentName.PROD]: 'production',
	[ServiceEnvironmentName.STAGE]: 'stage',
	[ServiceEnvironmentName.DEV]: 'dev',
};

// Share of healthy services an environment needs to count as stable / degraded.
export const ENVIRONMENT_RATIO_THRESHOLDS = {
	stable: 0.95,
	degraded: 0.7,
} as const;

export const ENVIRONMENT_STATUS_LABELS: Record<HealthToneType, string> = {
	mint: 'Стабильно',
	peach: 'Деградация',
	danger: 'Сбой',
	sky: 'Нет сервисов',
};

export const UPTIME_DAYS = 30;

export const UPTIME_LABELS = {
	from: '30 дней назад',
	to: 'сегодня',
} as const;

export const UPTIME_LEGEND: { status: UptimeStatusType; label: string }[] = [
	{ status: 'ok', label: 'Доступно' },
	{ status: 'warn', label: 'Деградация' },
	{ status: 'down', label: 'Сбой' },
];
