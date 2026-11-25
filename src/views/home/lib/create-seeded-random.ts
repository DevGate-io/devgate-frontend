const FNV_OFFSET_BASIS = 0x811c9dc5;
const FNV_PRIME = 0x01000193;
const LCG_MULTIPLIER = 1664525;
const LCG_INCREMENT = 1013904223;
const UINT32_RANGE = 0x100000000;

// FNV-1a: stable 32-bit hash so the same seed string always yields the same series.
const hashString = (value: string): number => {
	let hash = FNV_OFFSET_BASIS;

	for (let index = 0; index < value.length; index++) {
		hash ^= value.charCodeAt(index);
		hash = Math.imul(hash, FNV_PRIME);
	}

	return hash >>> 0;
};

/**
 * Deterministic pseudo-random generator (LCG) in [0, 1). Same seed → same
 * sequence on the server and on every render, so SSR output stays stable.
 */
export const createSeededRandom = (seed: string): (() => number) => {
	let state = hashString(seed);

	return () => {
		state = (Math.imul(state, LCG_MULTIPLIER) + LCG_INCREMENT) >>> 0;

		return state / UINT32_RANGE;
	};
};
