'use client';

import { useQuery } from 'react-query';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { readmeRepository } from '@/shared/api/readme/repository';

export const useReadmeGenerationEvents = (
	generationId: string | null,
	isActive: boolean,
) =>
	useQuery(
		[README_QUERY_KEYS.EVENTS, generationId],
		() => readmeRepository.getGenerationEvents(generationId ?? ''),
		{
			enabled: generationId !== null,
			refetchInterval: isActive ? 4000 : false,
		},
	);
