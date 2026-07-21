import { ServiceHealth } from '@/entities/service';

export const HEALTH_SUMMARY_PANEL_LABELS = {
	title: 'Здоровье сервисов',
	empty: 'Сервисов в каталоге пока нет.',
} as const;

export const HEALTH_ORDER: ServiceHealth[] = [
	ServiceHealth.HEALTHY,
	ServiceHealth.DEGRADED,
	ServiceHealth.DOWN,
	ServiceHealth.UNKNOWN,
];

export const HEALTH_TILE_LABEL: Record<ServiceHealth, string> = {
	[ServiceHealth.HEALTHY]: 'Healthy',
	[ServiceHealth.DEGRADED]: 'Degraded',
	[ServiceHealth.DOWN]: 'Down',
	[ServiceHealth.UNKNOWN]: 'Unknown',
};
