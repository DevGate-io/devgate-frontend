'use client';

import type { Icon } from '@phosphor-icons/react';
import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { FC } from 'react';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { isActiveHref } from '@/widgets/sidebar/lib/is-active';
import css from './index.module.css';

type NavItemProps = {
	href: string;
	label: string;
	icon: Icon;
	isCollapsed: boolean;
};

export const NavItem: FC<NavItemProps> = ({
	href,
	label,
	icon: ItemIcon,
	isCollapsed,
}) => {
	const pathname = usePathname();
	const isActive = isActiveHref(pathname, href);
	const closeMobile = useSidebarStore((state) => state.closeMobile);

	const handleClick = () => {
		closeMobile();
	};

	return (
		<Link
			href={href}
			onClick={handleClick}
			className={clsx(css.root, isActive && css.active)}
			aria-current={isActive ? 'page' : undefined}
			data-collapsed={isCollapsed || undefined}
			title={isCollapsed ? label : undefined}
		>
			<ItemIcon
				className={css.icon}
				size={20}
				weight={isActive ? 'regular' : 'light'}
				aria-hidden
			/>
			<span className={css.label}>{label}</span>
		</Link>
	);
};
