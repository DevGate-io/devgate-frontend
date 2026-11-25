'use client';

import { AppShell, rem, useMantineTheme } from '@mantine/core';
import type { FC, PropsWithChildren } from 'react';
import { OrganizationSetupGate } from '@/features/organization-setup-gate';
import { APP_SHELL_BREAKPOINTS } from '@/shared/config/media-queries';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { ActivityPanel } from '@/widgets/activity-panel';
import { ACTIVITY_PANEL_LABELS } from '@/widgets/activity-panel/constants';
import { Header } from '@/widgets/header';
import { MobileBackdrop, Sidebar } from '@/widgets/sidebar';
import { SIDEBAR_LABELS } from '@/widgets/sidebar/constants';
import css from './layout.module.css';

type AppShellSizesType = {
	headerHeight: number;
	navbarWidth: number;
	navbarWidthCollapsed: number;
	asideWidth: number;
	mainPadding: number;
};

const AuthorizedLayout: FC<PropsWithChildren> = ({ children }) => {
	const theme = useMantineTheme();
	const sizes: AppShellSizesType = theme.other.appShell;

	const isCollapsed = useSidebarStore((state) => state.navbar.isCollapsed);
	const isActivityPanelCollapsed = useSidebarStore(
		(state) => state.activityPanel.isCollapsed,
	);
	const mobileOpenPanel = useSidebarStore((state) => state.mobileOpenPanel);

	const isNavbarOpened = mobileOpenPanel === 'navbar';
	const isAsideOpened = mobileOpenPanel === 'activityPanel';

	return (
		<AppShell
			layout='alt'
			withBorder={false}
			header={{ height: sizes.headerHeight }}
			navbar={{
				width: isCollapsed ? sizes.navbarWidthCollapsed : sizes.navbarWidth,
				breakpoint: APP_SHELL_BREAKPOINTS.navbar,
				collapsed: { mobile: !isNavbarOpened },
			}}
			aside={{
				width: sizes.asideWidth,
				breakpoint: APP_SHELL_BREAKPOINTS.aside,
				collapsed: {
					desktop: isActivityPanelCollapsed,
					mobile: !isAsideOpened,
				},
			}}
			padding={sizes.mainPadding}
			classNames={{
				root: css.shell,
				header: css.header,
				navbar: css.navbar,
				aside: css.aside,
			}}
		>
			<AppShell.Header>
				<Header />
			</AppShell.Header>

			{/* Rendered right after the header: it shares the header z-index, so the
			    DOM order puts it above the header and below the drawers. */}
			<MobileBackdrop />

			<AppShell.Navbar
				aria-label={SIDEBAR_LABELS.root}
				data-mobile-opened={isNavbarOpened || undefined}
				style={{ '--shell-drawer-width': rem(sizes.navbarWidth) }}
			>
				<Sidebar />
			</AppShell.Navbar>

			<AppShell.Main>
				<OrganizationSetupGate>{children}</OrganizationSetupGate>
			</AppShell.Main>

			<AppShell.Aside
				aria-label={ACTIVITY_PANEL_LABELS.root}
				data-desktop-collapsed={isActivityPanelCollapsed || undefined}
				data-mobile-opened={isAsideOpened || undefined}
				style={{ '--shell-drawer-width': rem(sizes.asideWidth) }}
			>
				<ActivityPanel />
			</AppShell.Aside>
		</AppShell>
	);
};

export default AuthorizedLayout;
