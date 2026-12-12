'use client';

import { usePathname } from 'next/navigation';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { isActiveHref } from '@/widgets/sidebar/lib/is-active';

export const useNavItem = (href: string) => {
	const pathname = usePathname();
	const closeMobile = useSidebarStore((state) => state.closeMobile);
	const isActive = isActiveHref(pathname, href);

	return { isActive, handleClick: closeMobile };
};
