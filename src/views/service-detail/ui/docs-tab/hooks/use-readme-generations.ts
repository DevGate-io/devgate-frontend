'use client';

import { useQuery } from 'react-query';
import { README_GENERATIONS_PAGE_SIZE } from '@/shared/api/readme/constants';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { readmeRepository } from '@/shared/api/readme/repository';

const ACTIVE_STATUSES = new Set(['queued', 'running']);

export const useReadmeGenerations = (serviceId: string, page: number) =>
	useQuery(
		[README_QUERY_KEYS.GENERATIONS, serviceId, 'page', page],
		() =>
			readmeRepository.getGenerations(serviceId, {
				limit: README_GENERATIONS_PAGE_SIZE,
				offset: (page - 1) * README_GENERATIONS_PAGE_SIZE,
			}),
		{
			keepPreviousData: true,
			refetchInterval: (data) =>
				data?.items.some((generation) => ACTIVE_STATUSES.has(generation.status))
					? 2500
					: 15000,
		},
	);
