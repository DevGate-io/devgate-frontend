'use client';

import { useHydrated } from '@/shared/hooks/use-hydrated';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { useRecentlyViewedStore } from '@/shared/stores/use-recently-viewed-store';

export const useRecentlyViewedSection = (isCollapsed: boolean) => {
	const hydrated = useHydrated();
	const viewed = useRecentlyViewedStore((state) => state.viewed);
	const closeMobile = useSidebarStore((state) => state.closeMobile);
	const isVisible = hydrated && viewed.length > 0 && !isCollapsed;

	return { isVisible, viewed, handleClick: closeMobile };
};
