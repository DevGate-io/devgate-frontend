'use client';

import Link from 'next/link';
import type { FC } from 'react';
import { SETTINGS_LABELS } from '@/views/settings/constants';
import { useSettingsNav } from '@/views/settings/ui/settings-nav/hooks/use-settings-nav';
import css from './index.module.css';

export const SettingsNav: FC = () => {
	const { sections } = useSettingsNav();

	return (
		<nav aria-label={SETTINGS_LABELS.nav} className={css.root}>
			<ul className={css.list}>
				{sections.map((section) => (
					<li key={section.id}>
						<Link
							aria-current={section.isActive ? 'page' : undefined}
							className={css.link}
							href={section.href}
						>
							{section.title}
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
};
