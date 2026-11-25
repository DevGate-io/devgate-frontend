import { ServiceHealth } from '@/entities/service';
import type { HealthToneType } from '@/views/home/types';

const HEALTH_TO_TONE: Record<ServiceHealth, HealthToneType> = {
	[ServiceHealth.HEALTHY]: 'mint',
	[ServiceHealth.DEGRADED]: 'peach',
	[ServiceHealth.DOWN]: 'danger',
	[ServiceHealth.UNKNOWN]: 'sky',
};

export const healthToTone = (health: ServiceHealth): HealthToneType =>
	HEALTH_TO_TONE[health];
