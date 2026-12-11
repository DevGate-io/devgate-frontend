'use client';

import { useQuery } from 'react-query';
import { getReadmeGenerationEvents } from '@/shared/api/readme/get-readme-generation-events';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';

export const useReadmeGenerationEvents = (
	generationId: string | null,
	isActive: boolean,
) =>
	useQuery(
		[README_QUERY_KEYS.EVENTS, generationId],
		() => getReadmeGenerationEvents(generationId ?? ''),
		{
			enabled: generationId !== null,
			refetchInterval: isActive ? 4000 : false,
		},
	);
