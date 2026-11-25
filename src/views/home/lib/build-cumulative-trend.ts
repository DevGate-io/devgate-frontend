/**
 * Reconstructs the value at the end of every bucket by walking backwards from
 * the current value and undoing each bucket's net change.
 */
export const buildCumulativeTrend = (
	current: number,
	netPerBucket: number[],
): number[] => {
	const trend: number[] = [];
	let value = current;

	for (let index = netPerBucket.length - 1; index >= 0; index--) {
		trend.unshift(Math.max(0, value));
		value -= netPerBucket[index];
	}

	return trend;
};
