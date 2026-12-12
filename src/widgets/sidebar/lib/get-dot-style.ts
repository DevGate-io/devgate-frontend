import type { CSSProperties } from 'react';
import { getHealthColor } from '@/entities/service/lib/get-health-color';
import type { RecentlyViewedServiceType } from '@/shared/stores/use-recently-viewed-store';

// Entries without health fall back to the neutral accent defined in CSS.
export const getDotStyle = (
	health: RecentlyViewedServiceType['health'],
): CSSProperties | undefined =>
	health
		? ({ '--dot-color': getHealthColor(health) } as CSSProperties)
		: undefined;
