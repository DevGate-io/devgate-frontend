'use client';

import Link from 'next/link';
import type { CSSProperties, FC } from 'react';
import { getHealthColor } from '@/entities/service/lib/get-health-color';
import { pageConfig } from '@/shared/config/page.config';
import { useHydrated } from '@/shared/hooks/use-hydrated';
import { useSidebarStore } from '@/shared/stores/sidebar';
import {
	type RecentlyViewedServiceType,
	useRecentlyViewedStore,
} from '@/shared/stores/use-recently-viewed-store';
import { SIDEBAR_LABELS } from '@/widgets/sidebar/constants';
import css from './index.module.css';

type RecentlyViewedSectionProps = {
	isCollapsed: boolean;
};

// Entries without health fall back to the neutral accent defined in CSS.
const getDotStyle = (
	health: RecentlyViewedServiceType['health'],
): CSSProperties | undefined =>
	health
		? ({ '--dot-color': getHealthColor(health) } as CSSProperties)
		: undefined;

export const RecentlyViewedSection: FC<RecentlyViewedSectionProps> = ({
	isCollapsed,
}) => {
	const hydrated = useHydrated();
	const viewed = useRecentlyViewedStore((state) => state.viewed);
	const closeMobile = useSidebarStore((state) => state.closeMobile);

	if (!hydrated || viewed.length === 0 || isCollapsed) {
		return null;
	}

	const handleClick = () => {
		closeMobile();
	};

	return (
		<section className={css.root} aria-label={SIDEBAR_LABELS.recent}>
			<h2 className={css.title}>{SIDEBAR_LABELS.recent}</h2>
			<ul className={css.list}>
				{viewed.map((entry) => (
					<li key={entry.id}>
						<Link
							className={css.item}
							href={pageConfig.service(entry.id)}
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
