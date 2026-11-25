import { DEFAULT_HOME_PERIOD_ID, HOME_PERIODS } from '@/views/home/constants';
import type { HomePeriodType } from '@/views/home/types';

export const parseHomePeriod = (
	raw: string | string[] | undefined,
): HomePeriodType => {
	const value = Array.isArray(raw) ? raw[0] : raw;

	return (
		Object.values(HOME_PERIODS).find((period) => period.id === value) ??
		HOME_PERIODS[DEFAULT_HOME_PERIOD_ID]
	);
};
