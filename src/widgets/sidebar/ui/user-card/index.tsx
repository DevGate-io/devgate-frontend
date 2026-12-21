'use client';

import { Menu } from '@mantine/core';
import { SignOutIcon, UserCircleIcon } from '@phosphor-icons/react';
import Link from 'next/link';
import type { FC } from 'react';
import { pageConfig } from '@/shared/config/page.config';
import { SIDEBAR_LABELS } from '@/widgets/sidebar/constants';
import { useUserCard } from '@/widgets/sidebar/hooks/use-user-card';
import css from './index.module.css';

type UserCardProps = {
	isCollapsed: boolean;
};

export const UserCard: FC<UserCardProps> = ({ isCollapsed }) => {
	const { initials, fullName, roleLabel, handleLogout, handleProfileClick } =
		useUserCard();

	return (
		<Menu position='top-start' shadow='md' width={220}>
			<Menu.Target>
				<button
					type='button'
					className={css.root}
					data-collapsed={isCollapsed || undefined}
					title={isCollapsed ? fullName : undefined}
				>
					<span className={css.avatar} aria-hidden='true'>
						{initials}
					</span>
					<span className={css.info}>
						<span className={css.name}>{fullName}</span>
						{roleLabel && <span className={css.role}>{roleLabel}</span>}
					</span>
				</button>
			</Menu.Target>

			<Menu.Dropdown>
				<Menu.Item
					component={Link}
					href={pageConfig.users.profile}
					leftSection={<UserCircleIcon size={18} weight='light' aria-hidden />}
					onClick={handleProfileClick}
				>
					{SIDEBAR_LABELS.userMenu.profile}
				</Menu.Item>
				<Menu.Divider />
				<Menu.Item
					color='danger'
					leftSection={<SignOutIcon size={18} weight='light' aria-hidden />}
					onClick={handleLogout}
				>
					{SIDEBAR_LABELS.userMenu.logout}
				</Menu.Item>
			</Menu.Dropdown>
		</Menu>
	);
};
