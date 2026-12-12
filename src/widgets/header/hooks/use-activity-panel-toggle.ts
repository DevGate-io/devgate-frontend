'use client';

import { useMediaQuery } from '@mantine/hooks';
import { useUnreadNotificationsCount } from '@/features/notifications-feed/hooks/use-unread-notifications-count';
import { MEDIA_QUERIES } from '@/shared/config/media-queries';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { HEADER_LABELS } from '@/widgets/header/constants';

export const useActivityPanelToggle = () => {
	const isTablet = useMediaQuery(MEDIA_QUERIES.tablet);
	const unreadCount = useUnreadNotificationsCount();

	const isCollapsed = useSidebarStore(
		(state) => state.activityPanel.isCollapsed,
	);
	const toggle = useSidebarStore((state) => state.activityPanel.toggle);
	const mobileOpenPanel = useSidebarStore((state) => state.mobileOpenPanel);
	const toggleMobile = useSidebarStore((state) => state.toggleMobile);

	const isMobileOpened = mobileOpenPanel === 'activityPanel';
	const baseLabel = isTablet
		? isMobileOpened
			? HEADER_LABELS.activityPanel.close
			: HEADER_LABELS.activityPanel.open
		: isCollapsed
			? HEADER_LABELS.activityPanel.expand
			: HEADER_LABELS.activityPanel.collapse;

	const handleToggle = () => {
		if (isTablet) {
			toggleMobile('activityPanel');
			return;
		}

		toggle();
	};

	return {
		hasUnread: unreadCount > 0,
		ariaLabel: HEADER_LABELS.activityPanel.withUnread(baseLabel, unreadCount),
		handleToggle,
	};
};
