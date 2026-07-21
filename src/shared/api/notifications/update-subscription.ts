'use server';

import { revalidatePath } from 'next/cache';
import type { NotificationSubscriptionType } from '@/entities/notification';
import { apiClient } from '@/shared/api/client';
import type { CreateSubscriptionDtoType } from '@/shared/api/notifications/create-subscription';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export type UpdateSubscriptionDtoType = Partial<CreateSubscriptionDtoType> & {
	enabled?: boolean;
};

export const updateSubscription = async (
	id: string,
	dto: UpdateSubscriptionDtoType,
): Promise<NotificationSubscriptionType> => {
	const response = await apiClient.patch<NotificationSubscriptionType>(
		`${API_URLS.subscriptions}/${id}`,
		dto,
	);
	revalidatePath(pageConfig.profileNotifications);
	return response.data;
};
