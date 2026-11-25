import { ServiceHealth } from '@/entities/service';

const HEALTH_COLOR: Record<ServiceHealth, string> = {
	[ServiceHealth.HEALTHY]: 'var(--mantine-color-mint-5)',
	[ServiceHealth.DEGRADED]: 'var(--mantine-color-peach-5)',
	[ServiceHealth.DOWN]: 'var(--mantine-color-danger-5)',
	[ServiceHealth.UNKNOWN]: 'var(--mantine-color-gray-4)',
};

export const getHealthColor = (health: ServiceHealth): string =>
	HEALTH_COLOR[health];
