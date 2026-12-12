'use client';

import { usePathname } from 'next/navigation';
import { pageConfig } from '@/shared/config/page.config';

export const useSettingsLink = () => {
	const pathname = usePathname();
	const current =
		pathname === pageConfig.settings ||
		pathname.startsWith(`${pageConfig.settings}/`);

	return { isCurrent: current };
};
