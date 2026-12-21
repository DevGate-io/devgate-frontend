'use client';

import Link from 'next/link';
import type { FC } from 'react';
import { pageConfig } from '@/shared/config/page.config';
import { SIDEBAR_LABELS } from '@/widgets/sidebar/constants';
import { useRecentlyViewedSection } from '@/widgets/sidebar/hooks/use-recently-viewed-section';
import { getDotStyle } from '@/widgets/sidebar/lib/get-dot-style';
import css from './index.module.css';

type RecentlyViewedSectionProps = {
	isCollapsed: boolean;
};

export const RecentlyViewedSection: FC<RecentlyViewedSectionProps> = ({
	isCollapsed,
}) => {
	const { isVisible, viewed, handleClick } =
		useRecentlyViewedSection(isCollapsed);

	if (!isVisible) {
		return null;
	}

	return (
		<section className={css.root} aria-label={SIDEBAR_LABELS.recent}>
			<h2 className={css.title}>{SIDEBAR_LABELS.recent}</h2>
			<ul className={css.list}>
				{viewed.map((entry) => (
					<li key={entry.id}>
						<Link
							className={css.item}
							href={pageConfig.catalog.service(entry.id)}
							onClick={handleClick}
						>
							<span
								className={css.dot}
								style={getDotStyle(entry.health)}
								aria-hidden='true'
							/>
							<span className={css.name}>{entry.name}</span>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
};
