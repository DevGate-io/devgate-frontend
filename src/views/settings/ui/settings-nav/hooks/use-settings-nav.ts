'use client';

import { usePathname } from 'next/navigation';
import { Role } from '@/entities/user';
import { useSession } from '@/shared/hooks/use-session';
import { SETTINGS_SECTIONS } from '@/views/settings/constants';
import { getVisibleSections } from '@/views/settings/lib/get-visible-sections';

export const useSettingsNav = () => {
	const session = useSession();
	const pathname = usePathname();
	const isAdmin = session.data?.role === Role.ADMIN;
	const sections = getVisibleSections(SETTINGS_SECTIONS, isAdmin).map(
		(section) => ({
			...section,
			isActive:
				pathname === section.href || pathname.startsWith(`${section.href}/`),
		}),
	);

	return { sections };
};
