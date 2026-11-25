import clsx from 'clsx';
import type { FC } from 'react';
import { SPARKLINE_SIZE } from '@/views/home/constants';
import { buildSparklinePaths } from '@/views/home/lib/build-sparkline-paths';
import css from './index.module.css';

type SparklineProps = {
	points: number[];
	className?: string;
};

const VIEW_BOX = `0 0 ${SPARKLINE_SIZE.width} ${SPARKLINE_SIZE.height}`;

/** Decorative trend line; colour comes from `currentColor`. */
export const Sparkline: FC<SparklineProps> = ({ points, className }) => {
	const paths = buildSparklinePaths(points, SPARKLINE_SIZE);

	if (!paths) return null;

	return (
		<svg
			className={clsx(css.root, className)}
			viewBox={VIEW_BOX}
			preserveAspectRatio='none'
			aria-hidden='true'
			focusable='false'
		>
			<path className={css.area} d={paths.area} />
			<path className={css.line} d={paths.line} />
		</svg>
	);
};
