import { ENVIRONMENT_RATIO_THRESHOLDS } from '@/views/home/constants';
import type { HealthToneType } from '@/views/home/types';

export const getToneByRatio = (
	ratio: number,
	servicesCount: number,
): HealthToneType => {
	if (servicesCount === 0) return 'sky';
	if (ratio >= ENVIRONMENT_RATIO_THRESHOLDS.stable) return 'mint';
	if (ratio >= ENVIRONMENT_RATIO_THRESHOLDS.degraded) return 'peach';
	return 'danger';
};
