'use client';

import { useMediaQuery } from '@mantine/hooks';
import { MEDIA_QUERIES } from '@/shared/config/media-queries';
import { useSidebarStore } from '@/shared/stores/sidebar';

// The mobile drawer is always rail-wide, so the desktop "collapsed" preference
// must not squeeze its content into the icon-only layout.
export const useIsSidebarCollapsed = (): boolean => {
	const isCollapsed = useSidebarStore((state) => state.navbar.isCollapsed);
	const isMobile = useMediaQuery(MEDIA_QUERIES.mobile);

	return isCollapsed && !isMobile;
};
