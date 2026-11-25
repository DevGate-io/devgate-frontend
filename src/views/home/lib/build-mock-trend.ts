import { createSeededRandom } from '@/views/home/lib/create-seeded-random';

const RELATIVE_AMPLITUDE = 0.12;
const MIN_AMPLITUDE = 1;
const MEAN_REVERSION = 0.6;

/**
 * TODO(mock-data): the backend has no metric history API — replace with a real
 * per-bucket series once it exists. Until then this builds a deterministic
 * (seeded) gently varying series of `bucketCount` points that ends exactly at
 * the current real value. A zero metric stays flat: inventing past values
 * (e.g. phantom incidents next to «нет инцидентов») would mislead.
 */
export const buildMockTrend = (
	seed: string,
	current: number,
	bucketCount: number,
): number[] => {
	if (current === 0) return Array.from({ length: bucketCount }, () => 0);

	const random = createSeededRandom(seed);
	const amplitude = Math.max(MIN_AMPLITUDE, current * RELATIVE_AMPLITUDE);
	const trend = [current];
	let offset = 0;

	for (let index = 1; index < bucketCount; index++) {
		offset = offset * MEAN_REVERSION + (random() - 0.5) * 2 * amplitude;
		trend.unshift(Math.max(0, Math.round(current + offset)));
	}

	return trend;
};
