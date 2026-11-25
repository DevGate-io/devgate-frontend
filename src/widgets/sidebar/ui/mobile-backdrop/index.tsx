'use client';

import { useHotkeys } from '@mantine/hooks';
import { useSidebarStore } from '@/shared/stores/sidebar';
import { SIDEBAR_LABELS } from '@/widgets/sidebar/constants';
import css from './index.module.css';

// With `layout="alt"` the opened drawer sits above the header and covers its
// toggle, so the backdrop (click / Escape) is the way to close it.
export const MobileBackdrop = () => {
	const mobileOpenPanel = useSidebarStore((state) => state.mobileOpenPanel);
	const closeMobile = useSidebarStore((state) => state.closeMobile);

	const handleEscape = () => {
		if (mobileOpenPanel) {
			closeMobile();
		}
	};

	useHotkeys([['Escape', handleEscape, { preventDefault: false }]]);

	if (!mobileOpenPanel) {
		return null;
	}

	return (
		<button
			type='button'
			className={css.root}
			data-panel={mobileOpenPanel}
			aria-label={SIDEBAR_LABELS.backdrop}
			onClick={closeMobile}
		/>
	);
};
