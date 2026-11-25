import type { CSSProperties } from 'react';
import type { NotificationToneType } from '@/widgets/activity-panel/types';

// Exposes the tone's palette steps as CSS custom properties so item styles
// stay token-based without a per-tone selector table in every module.
export const getToneStyle = (tone: NotificationToneType): CSSProperties =>
	({
		'--tone-3': `var(--mantine-color-${tone}-3)`,
		'--tone-4': `var(--mantine-color-${tone}-4)`,
		'--tone-5': `var(--mantine-color-${tone}-5)`,
		'--tone-6': `var(--mantine-color-${tone}-6)`,
	}) as CSSProperties;
