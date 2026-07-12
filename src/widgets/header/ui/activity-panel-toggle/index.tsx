'use client';

import { useMediaQuery } from '@mantine/hooks';
import { MEDIA_QUERIES } from '@/shared/config/media-queries';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { HEADER_LABELS } from '@/widgets/header/constants';
import { BellIcon } from '@/widgets/header/icons/bell-icon';
import { IconButton } from '@/widgets/header/ui/icon-button';

export const ActivityPanelToggle = () => {
	const isTablet = useMediaQuery(MEDIA_QUERIES.tablet);

	const isCollapsed = useSidebarStore(
		(state) => state.activityPanel.isCollapsed,
	);
	const toggle = useSidebarStore((state) => state.activityPanel.toggle);
	const mobileOpenPanel = useSidebarStore((state) => state.mobileOpenPanel);
	const toggleMobile = useSidebarStore((state) => state.toggleMobile);

	if (isTablet) {
		const isMobileOpened = mobileOpenPanel === 'activityPanel';
		const ariaLabel = isMobileOpened
			? HEADER_LABELS.activityPanel.close
			: HEADER_LABELS.activityPanel.open;

		const handleMobileToggle = () => {
			toggleMobile('activityPanel');
		};

		return (
			<IconButton ariaLabel={ariaLabel} onClick={handleMobileToggle}>
				<BellIcon />
			</IconButton>
		);
	}

	const ariaLabel = isCollapsed
		? HEADER_LABELS.activityPanel.expand
		: HEADER_LABELS.activityPanel.collapse;

	return (
		<IconButton ariaLabel={ariaLabel} onClick={toggle}>
			<BellIcon />
		</IconButton>
	);
};
