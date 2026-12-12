'use client';

import { useMediaQuery } from '@mantine/hooks';
import { MEDIA_QUERIES } from '@/shared/config/media-queries';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { HEADER_LABELS } from '@/widgets/header/constants';

export const useSidebarToggle = () => {
	const isMobile = useMediaQuery(MEDIA_QUERIES.mobile);

	const isCollapsed = useSidebarStore((state) => state.navbar.isCollapsed);
	const toggle = useSidebarStore((state) => state.navbar.toggle);
	const mobileOpenPanel = useSidebarStore((state) => state.mobileOpenPanel);
	const toggleMobile = useSidebarStore((state) => state.toggleMobile);

	const isMobileOpened = mobileOpenPanel === 'navbar';
	const ariaLabel = isMobile
		? isMobileOpened
			? HEADER_LABELS.sidebar.close
			: HEADER_LABELS.sidebar.open
		: isCollapsed
			? HEADER_LABELS.sidebar.expand
			: HEADER_LABELS.sidebar.collapse;

	const handleToggle = () => {
		if (isMobile) {
			toggleMobile('navbar');
			return;
		}

		toggle();
	};

	return { ariaLabel, handleToggle };
};
