'use server';

import { revalidatePath } from 'next/cache';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export const deleteService = async (id: string): Promise<void> => {
	await apiClient.delete(`${API_URLS.services}/${id}`);
	revalidatePath(pageConfig.catalog);
};
