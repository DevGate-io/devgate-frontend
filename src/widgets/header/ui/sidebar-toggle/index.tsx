'use client';

import { useMediaQuery } from '@mantine/hooks';
import { SidebarSimpleIcon } from '@phosphor-icons/react';
import { MEDIA_QUERIES } from '@/shared/config/media-queries';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { HEADER_LABELS } from '@/widgets/header/constants';
import { IconButton } from '@/widgets/header/ui/icon-button';

export const SidebarToggle = () => {
	const isMobile = useMediaQuery(MEDIA_QUERIES.mobile);

	const isCollapsed = useSidebarStore((state) => state.navbar.isCollapsed);
	const toggle = useSidebarStore((state) => state.navbar.toggle);
	const mobileOpenPanel = useSidebarStore((state) => state.mobileOpenPanel);
	const toggleMobile = useSidebarStore((state) => state.toggleMobile);

	const icon = <SidebarSimpleIcon size={20} weight='light' aria-hidden />;

	if (isMobile) {
		const isMobileOpened = mobileOpenPanel === 'navbar';
		const ariaLabel = isMobileOpened
			? HEADER_LABELS.sidebar.close
			: HEADER_LABELS.sidebar.open;

		const handleMobileToggle = () => {
			toggleMobile('navbar');
		};

		return (
			<IconButton ariaLabel={ariaLabel} onClick={handleMobileToggle}>
				{icon}
			</IconButton>
		);
	}

	const ariaLabel = isCollapsed
		? HEADER_LABELS.sidebar.expand
		: HEADER_LABELS.sidebar.collapse;

	return (
		<IconButton ariaLabel={ariaLabel} onClick={toggle}>
			{icon}
		</IconButton>
	);
};
