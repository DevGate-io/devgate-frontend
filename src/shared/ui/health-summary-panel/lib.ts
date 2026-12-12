import type { ServiceHealth } from '@/entities/service';
import type { HealthSummaryType } from '@/shared/lib/compute-health-summary';
import { HEALTH_ORDER } from './constants';

export type HealthSegmentType = {
	health: ServiceHealth;
	widthPercent: number;
};

export const buildHealthSegments = (
	summary: HealthSummaryType,
): HealthSegmentType[] =>
	HEALTH_ORDER.filter((health) => summary.counts[health] > 0).map((health) => ({
		health,
		widthPercent: (summary.counts[health] / summary.total) * 100,
	}));
