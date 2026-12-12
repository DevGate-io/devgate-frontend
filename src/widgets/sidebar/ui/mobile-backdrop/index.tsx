'use client';

import { SIDEBAR_LABELS } from '@/widgets/sidebar/constants';
import { useMobileBackdrop } from '@/widgets/sidebar/hooks/use-mobile-backdrop';
import css from './index.module.css';

// With `layout="alt"` the opened drawer sits above the header and covers its
// toggle, so the backdrop (click / Escape) is the way to close it.
export const MobileBackdrop = () => {
	const { mobileOpenPanel, closeMobile } = useMobileBackdrop();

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
