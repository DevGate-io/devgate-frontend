'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { FC } from 'react';
import { Role } from '@/entities/user';
import { useSession } from '@/shared/hooks/use-session';
import { SETTINGS_LABELS, SETTINGS_SECTIONS } from '../../constants';
import { getVisibleSections } from '../../lib/get-visible-sections';
import css from './index.module.css';

export const SettingsNav: FC = () => {
	const session = useSession();
	const pathname = usePathname();
	const isAdmin = session.data?.role === Role.ADMIN;
	const sections = getVisibleSections(SETTINGS_SECTIONS, isAdmin);

	return (
		<nav aria-label={SETTINGS_LABELS.nav} className={css.root}>
			<ul className={css.list}>
				{sections.map((section) => {
					const isActive =
						pathname === section.href ||
						pathname.startsWith(`${section.href}/`);

					return (
						<li key={section.id}>
							<Link
								aria-current={isActive ? 'page' : undefined}
								className={css.link}
								href={section.href}
							>
								{section.title}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
};
