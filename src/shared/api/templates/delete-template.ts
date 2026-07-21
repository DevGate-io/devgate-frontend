'use server';

import { revalidatePath } from 'next/cache';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export const deleteTemplate = async (id: string): Promise<void> => {
	await apiClient.delete(`${API_URLS.templates}/${id}`);
	revalidatePath(pageConfig.templates);
};
