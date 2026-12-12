'use client';

import { useLogout } from '@/features/logout/hooks/use-logout';
import { useCurrentUser } from '@/shared/config/app-providers/auth-provider';
import { getUserInitials } from '@/shared/lib/get-user-initials';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { ROLE_LABELS, SIDEBAR_LABELS } from '@/widgets/sidebar/constants';

export const useUserCard = () => {
	const { user } = useCurrentUser();
	const { handleLogout } = useLogout();
	const closeMobile = useSidebarStore((state) => state.closeMobile);

	const initials = getUserInitials(user);
	const fullName = user?.fullName ?? SIDEBAR_LABELS.userMenu.fallbackName;
	const roleLabel = user ? ROLE_LABELS[user.role] : null;

	return {
		initials,
		fullName,
		roleLabel,
		handleLogout,
		handleProfileClick: closeMobile,
	};
};
