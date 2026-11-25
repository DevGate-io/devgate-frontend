'use client';

import { useMediaQuery } from '@mantine/hooks';
import { BellIcon } from '@phosphor-icons/react';
import { useUnreadNotificationsCount } from '@/features/notifications-feed/hooks/use-unread-notifications-count';
import { MEDIA_QUERIES } from '@/shared/config/media-queries';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { HEADER_LABELS } from '@/widgets/header/constants';
import { IconButton } from '@/widgets/header/ui/icon-button';

export const ActivityPanelToggle = () => {
	const isTablet = useMediaQuery(MEDIA_QUERIES.tablet);
	const unreadCount = useUnreadNotificationsCount();

	const isCollapsed = useSidebarStore(
		(state) => state.activityPanel.isCollapsed,
	);
	const toggle = useSidebarStore((state) => state.activityPanel.toggle);
	const mobileOpenPanel = useSidebarStore((state) => state.mobileOpenPanel);
	const toggleMobile = useSidebarStore((state) => state.toggleMobile);

	const hasUnread = unreadCount > 0;
	const icon = <BellIcon size={20} weight='light' aria-hidden />;

	if (isTablet) {
		const isMobileOpened = mobileOpenPanel === 'activityPanel';
		const baseLabel = isMobileOpened
			? HEADER_LABELS.activityPanel.close
			: HEADER_LABELS.activityPanel.open;

		const handleMobileToggle = () => {
			toggleMobile('activityPanel');
		};

		return (
			<IconButton
				ariaLabel={HEADER_LABELS.activityPanel.withUnread(
					baseLabel,
					unreadCount,
				)}
				onClick={handleMobileToggle}
				withIndicator={hasUnread}
			>
				{icon}
			</IconButton>
		);
	}

	const baseLabel = isCollapsed
		? HEADER_LABELS.activityPanel.expand
		: HEADER_LABELS.activityPanel.collapse;

	return (
		<IconButton
			ariaLabel={HEADER_LABELS.activityPanel.withUnread(baseLabel, unreadCount)}
			onClick={toggle}
			withIndicator={hasUnread}
		>
			{icon}
		</IconButton>
	);
};
