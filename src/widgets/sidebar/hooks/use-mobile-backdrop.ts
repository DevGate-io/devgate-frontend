'use client';

import { useHotkeys } from '@mantine/hooks';
import { useSidebarStore } from '@/shared/stores/sidebar';

export const useMobileBackdrop = () => {
	const mobileOpenPanel = useSidebarStore((state) => state.mobileOpenPanel);
	const closeMobile = useSidebarStore((state) => state.closeMobile);

	const handleEscape = () => {
		if (mobileOpenPanel) {
			closeMobile();
		}
	};

	useHotkeys([['Escape', handleEscape, { preventDefault: false }]]);

	return { mobileOpenPanel, closeMobile };
};
