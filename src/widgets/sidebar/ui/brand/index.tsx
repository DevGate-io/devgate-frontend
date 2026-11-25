import type { FC } from 'react';
import Logo from '@/public/images/icons/logo-light.svg';
import { SIDEBAR_LABELS } from '@/widgets/sidebar/constants';
import css from './index.module.css';

type BrandProps = {
	isCollapsed: boolean;
};

export const Brand: FC<BrandProps> = ({ isCollapsed }) => {
	return (
		<header className={css.root} data-collapsed={isCollapsed || undefined}>
			<span className={css.mark} aria-hidden='true'>
				<Logo />
			</span>
			<span className={css.name}>{SIDEBAR_LABELS.brand}</span>
		</header>
	);
};
