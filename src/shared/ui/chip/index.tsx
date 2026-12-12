import cx from 'clsx';
import type { ComponentProps } from 'react';

import type { ChipVariant } from './constants';
import { CHIP_COLOR_CLASS } from './constants';
import css from './index.module.css';

type ChipCustomProps = {
	color?: ChipVariant;
};

type ChipProps = ComponentProps<'input'> & ChipCustomProps;

export const Chip = ({
	className,
	children,
	type = 'checkbox',
	color = 'primary',
	...props
}: ChipProps) => {
	const classNames = cx(css.root, className, CHIP_COLOR_CLASS[color]);

	return (
		<label className={css.label}>
			<input className={css.input} type={type} {...props} />
			<div className={classNames}>{children}</div>
		</label>
	);
};
