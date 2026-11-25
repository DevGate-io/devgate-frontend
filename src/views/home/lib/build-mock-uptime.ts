import { createSeededRandom } from '@/views/home/lib/create-seeded-random';
import type { UptimeStatusType } from '@/views/home/types';

type IncidentOddsType = {
	warn: number;
	down: number;
};

// Chance of a degraded / failed day, by the environment's current status.
const INCIDENT_ODDS: Record<
	Exclude<UptimeStatusType, 'none'>,
	IncidentOddsType
> = {
	ok: { warn: 0.07, down: 0.02 },
	warn: { warn: 0.2, down: 0.04 },
	down: { warn: 0.18, down: 0.12 },
};

/**
 * TODO(mock-data): no availability history API — replace with real daily
 * availability per environment. Builds a deterministic (seeded by `seed`)
 * history of `length` days whose last tick is the current real status.
 * Environments without services (`none`) get an empty neutral strip.
 */
export const buildMockUptime = (
	seed: string,
	current: UptimeStatusType,
	length: number,
): UptimeStatusType[] => {
	if (current === 'none') {
		return Array.from({ length }, (): UptimeStatusType => 'none');
	}

	const random = createSeededRandom(seed);
	const odds = INCIDENT_ODDS[current];

	const history = Array.from({ length: length - 1 }, (): UptimeStatusType => {
		const roll = random();
		if (roll < odds.down) return 'down';
		if (roll < odds.down + odds.warn) return 'warn';
		return 'ok';
	});

	return [...history, current];
};
