import type { HomePeriodType } from '@/views/home/types';

/**
 * Index of the rolling bucket that contains `time` (0 = oldest, last = the one
 * ending at `now`), or -1 when it falls outside the period window. Timestamps
 * slightly in the future (backend/frontend clock skew) land in the last bucket.
 */
export const getBucketIndex = (
	time: number,
	now: number,
	period: HomePeriodType,
): number => {
	if (!Number.isFinite(time)) return -1;

	const offset = Math.floor(Math.max(0, now - time) / period.bucketMs);
	if (offset >= period.bucketCount) return -1;

	return period.bucketCount - 1 - offset;
};

export const countPerBucket = (
	times: number[],
	now: number,
	period: HomePeriodType,
): number[] => {
	const buckets = Array.from({ length: period.bucketCount }, () => 0);

	for (const time of times) {
		const index = getBucketIndex(time, now, period);
		if (index >= 0) buckets[index] += 1;
	}

	return buckets;
};
