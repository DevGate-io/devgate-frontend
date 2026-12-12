'use client';

import { BellIcon } from '@phosphor-icons/react';
import { useActivityPanelToggle } from '@/widgets/header/hooks/use-activity-panel-toggle';
import { IconButton } from '@/widgets/header/ui/icon-button';

export const ActivityPanelToggle = () => {
	const { hasUnread, ariaLabel, handleToggle } = useActivityPanelToggle();

	return (
		<IconButton
			ariaLabel={ariaLabel}
			onClick={handleToggle}
			withIndicator={hasUnread}
		>
			<BellIcon size={20} weight='light' aria-hidden />
		</IconButton>
	);
};
