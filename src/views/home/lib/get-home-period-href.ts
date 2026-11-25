import { HOME_PERIOD_PARAM } from '@/views/home/constants';
import type { HomePeriodIdType } from '@/views/home/types';

export const getHomePeriodHref = (periodId: HomePeriodIdType): string =>
	`?${HOME_PERIOD_PARAM}=${periodId}`;
