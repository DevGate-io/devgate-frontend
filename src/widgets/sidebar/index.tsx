'use client';

import { useIsSidebarCollapsed } from '@/widgets/sidebar/hooks/use-is-sidebar-collapsed';
import { useSidebarSections } from '@/widgets/sidebar/hooks/use-sidebar-sections';
import { Brand } from '@/widgets/sidebar/ui/brand';
import { NavItem } from '@/widgets/sidebar/ui/nav-item';
import { RecentlyViewedSection } from '@/widgets/sidebar/ui/recently-viewed-section';
import { UserCard } from '@/widgets/sidebar/ui/user-card';
import css from './index.module.css';

export { MobileBackdrop } from '@/widgets/sidebar/ui/mobile-backdrop';

// The landmark is `AppShell.Navbar` (renders <nav aria-label>), so the rail
// itself is a plain layout container — a nested <nav> would duplicate it.
export const Sidebar = () => {
	const isCollapsed = useIsSidebarCollapsed();
	const { sections } = useSidebarSections();

	return (
		<div className={css.root} data-collapsed={isCollapsed || undefined}>
			<Brand isCollapsed={isCollapsed} />

			{sections.map((section) => (
				<section
					key={section.id}
					className={css.section}
					aria-label={section.label}
				>
					<h2 className={css.title}>{section.label}</h2>
					<ul className={css.list}>
						{section.items.map((item) => (
							<li key={item.id}>
								<NavItem
									href={item.href}
									label={item.label}
									icon={item.icon}
									isCollapsed={isCollapsed}
								/>
							</li>
						))}
					</ul>
				</section>
			))}

			<RecentlyViewedSection isCollapsed={isCollapsed} />

			<UserCard isCollapsed={isCollapsed} />
		</div>
	);
};
