import type { ReadmePushEventType } from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type ReadmePushEventsFiltersType = {
	repo?: string;
	serviceId?: string;
	status?: string;
};

export const getReadmePushEvents = async (
	filters: ReadmePushEventsFiltersType = {},
): Promise<ReadmePushEventType[]> => {
	const response = await apiClient.get<ReadmePushEventType[]>(
		`${API_URLS.readme}/push-events`,
		{ params: { ...filters, limit: 50 } },
	);

	return response.data;
};
