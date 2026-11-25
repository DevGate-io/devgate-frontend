'use client';

import { MoonIcon, SunIcon } from '@phosphor-icons/react';
import { OrganizationSwitcher } from '@/features/organization-switcher';
import { HEADER_LABELS } from '@/widgets/header/constants';
import { useColorSchemeToggle } from '@/widgets/header/hooks/use-color-scheme-toggle';
import { ActivityPanelToggle } from '@/widgets/header/ui/activity-panel-toggle';
import { IconButton } from '@/widgets/header/ui/icon-button';
import { SettingsLink } from '@/widgets/header/ui/settings-link';
import css from './index.module.css';

export const HeaderActions = () => {
	const { isDark, handleToggle } = useColorSchemeToggle();
	const ThemeIcon = isDark ? SunIcon : MoonIcon;

	return (
		<nav className={css.root} aria-label={HEADER_LABELS.actions}>
			<OrganizationSwitcher />

			<IconButton
				ariaLabel={
					isDark ? HEADER_LABELS.theme.light : HEADER_LABELS.theme.dark
				}
				onClick={handleToggle}
			>
				<ThemeIcon size={20} weight='light' aria-hidden />
			</IconButton>

			<SettingsLink />

			<ActivityPanelToggle />
		</nav>
	);
};
