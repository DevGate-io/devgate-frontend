'use server';

import type { NotificationType } from '@/entities/notification';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export const markNotificationRead = async (
	id: string,
): Promise<NotificationType> => {
	const response = await apiClient.patch<NotificationType>(
		`${API_URLS.notifications}/${id}/read`,
	);

	return response.data;
};
