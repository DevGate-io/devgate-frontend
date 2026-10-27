'use client';

import { AppShell } from '@mantine/core';
import type { FC, PropsWithChildren } from 'react';
import { OrganizationSetupGate } from '@/features/organization-setup-gate';
import { APP_SHELL_BREAKPOINTS } from '@/shared/config/media-queries';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { ActivityPanel } from '@/widgets/activity-panel';
import { Header } from '@/widgets/header';
import { Sidebar } from '@/widgets/sidebar';
import css from './layout.module.css';

const NAVBAR_WIDTH_EXPANDED = 248;
const NAVBAR_WIDTH_COLLAPSED = 72;

const AuthorizedLayout: FC<PropsWithChildren> = ({ children }) => {
	const isCollapsed = useSidebarStore((state) => state.navbar.isCollapsed);
	const isActivityPanelCollapsed = useSidebarStore(
		(state) => state.activityPanel.isCollapsed,
	);
	const mobileOpenPanel = useSidebarStore((state) => state.mobileOpenPanel);
	const navbarWidth = isCollapsed
		? NAVBAR_WIDTH_COLLAPSED
		: NAVBAR_WIDTH_EXPANDED;

	return (
		<AppShell
			header={{ height: 60 }}
			navbar={{
				width: navbarWidth,
				breakpoint: APP_SHELL_BREAKPOINTS.navbar,
				collapsed: { mobile: mobileOpenPanel !== 'navbar' },
			}}
			aside={{
				width: 320,
				breakpoint: APP_SHELL_BREAKPOINTS.aside,
				collapsed: {
					desktop: isActivityPanelCollapsed,
					mobile: mobileOpenPanel !== 'activityPanel',
				},
			}}
			padding={24}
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

			<AppShell.Navbar
				className={css.navbarShell}
				data-collapsed={isCollapsed || undefined}
			>
				<Sidebar />
			</AppShell.Navbar>

			<AppShell.Main>
				<OrganizationSetupGate>{children}</OrganizationSetupGate>
			</AppShell.Main>

			<AppShell.Aside>
				<ActivityPanel />
			</AppShell.Aside>
		</AppShell>
	);
};

export default AuthorizedLayout;
