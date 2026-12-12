import cx from 'clsx';
import type { ReactNode } from 'react';
import { getMarqueeAnimationParams } from './get-marquee-animation-params';
import css from './index.module.css';

type MarqueeLineProps = {
	children: ReactNode;
	speed: number;
	className?: string;
	reverse?: boolean;
};

export const MarqueeLine = ({
	children,
	speed,
	className,
	reverse,
}: MarqueeLineProps) => {
	const animationParams = getMarqueeAnimationParams(speed, reverse);

	return (
		<div className={cx(css.root, className)}>
			<div className={css.leftPart} style={animationParams.leftPart}>
				{children}
			</div>
			<div className={css.rightPart} style={animationParams.rightPart}>
				{children}
			</div>
		</div>
	);
};
