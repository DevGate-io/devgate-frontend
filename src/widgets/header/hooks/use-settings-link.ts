'use client';

import { usePathname } from 'next/navigation';
import { pageConfig } from '@/shared/config/page.config';

export const useSettingsLink = () => {
	const pathname = usePathname();
	const current =
		pathname === pageConfig.settings.home ||
		pathname.startsWith(`${pageConfig.settings.home}/`);

	return { isCurrent: current };
};
