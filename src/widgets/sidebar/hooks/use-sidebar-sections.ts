'use client';

import { useFeatureFlags } from '@/shared/config/app-providers/feature-flags-provider';
import { SIDEBAR_SECTIONS } from '@/widgets/sidebar/constants';

export const useSidebarSections = () => {
	const featureFlags = useFeatureFlags();

	const sections = SIDEBAR_SECTIONS.map((section) => ({
		...section,
		items: section.items.filter(
			(item) => !item.featureFlag || featureFlags[item.featureFlag],
		),
	}));

	return { sections };
};
