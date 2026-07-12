'use client';

import { HEADER_LABELS } from '@/widgets/header/constants';
import { useColorSchemeToggle } from '@/widgets/header/hooks/use-color-scheme-toggle';
import { MoonIcon } from '@/widgets/header/icons/moon-icon';
import { SettingsIcon } from '@/widgets/header/icons/settings-icon';
import { SunIcon } from '@/widgets/header/icons/sun-icon';
import { ActivityPanelToggle } from '@/widgets/header/ui/activity-panel-toggle';
import { IconButton } from '@/widgets/header/ui/icon-button';
import { ProfileMenu } from '@/widgets/header/ui/profile-menu';
import { SidebarToggle } from '@/widgets/header/ui/sidebar-toggle';
import css from './index.module.css';

export const HeaderActions = () => {
	const { isDark, handleToggle } = useColorSchemeToggle();

	return (
		<nav className={css.root} aria-label={HEADER_LABELS.actions}>
			<SidebarToggle />

			<IconButton
				ariaLabel={
					isDark ? HEADER_LABELS.theme.light : HEADER_LABELS.theme.dark
				}
				onClick={handleToggle}
			>
				{isDark ? <SunIcon /> : <MoonIcon />}
			</IconButton>

			<ActivityPanelToggle />

			<IconButton ariaLabel={HEADER_LABELS.settings}>
				<SettingsIcon />
			</IconButton>

			<ProfileMenu />
		</nav>
	);
};
