type SparklineBoxType = {
	width: number;
	height: number;
	padding: number;
};

type SparklinePathsType = {
	line: string;
	area: string;
};

const round = (value: number): number => Math.round(value * 100) / 100;

/**
 * SVG paths for a sparkline normalised to min..max inside the box (with
 * vertical padding for the stroke). A flat series becomes a centred line.
 * Returns null for fewer than two points — nothing meaningful to draw.
 */
export const buildSparklinePaths = (
	points: number[],
	{ width, height, padding }: SparklineBoxType,
): SparklinePathsType | null => {
	if (points.length < 2) return null;

	const min = Math.min(...points);
	const range = Math.max(...points) - min;
	const step = width / (points.length - 1);
	const drawableHeight = height - padding * 2;

	const coordinates = points.map((value, index) => {
		const y =
			range === 0
				? height / 2
				: padding + (1 - (value - min) / range) * drawableHeight;

		return `${round(index * step)},${round(y)}`;
	});

	const line = `M${coordinates.join(' L')}`;

	return {
		line,
		area: `${line} L${width},${height} L0,${height} Z`,
	};
};
