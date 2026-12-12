'use client';

import { SidebarSimpleIcon } from '@phosphor-icons/react';
import { useSidebarToggle } from '@/widgets/header/hooks/use-sidebar-toggle';
import { IconButton } from '@/widgets/header/ui/icon-button';

export const SidebarToggle = () => {
	const { ariaLabel, handleToggle } = useSidebarToggle();

	return (
		<IconButton ariaLabel={ariaLabel} onClick={handleToggle}>
			<SidebarSimpleIcon size={20} weight='light' aria-hidden />
		</IconButton>
	);
};
