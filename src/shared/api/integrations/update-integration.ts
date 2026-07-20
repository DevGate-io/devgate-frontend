'use server';

import { revalidatePath } from 'next/cache';
import type { IntegrationType } from '@/entities/integration';
import { apiClient } from '@/shared/api/client';
import type { CreateIntegrationDtoType } from '@/shared/api/integrations/create-integration';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export type UpdateIntegrationDtoType = CreateIntegrationDtoType;

export const updateIntegration = async (
	id: string,
	dto: UpdateIntegrationDtoType,
): Promise<IntegrationType> => {
	const response = await apiClient.patch<IntegrationType>(
		`${API_URLS.integrations}/${id}`,
		dto,
	);

	revalidatePath(pageConfig.adminIntegrations);

	return response.data;
};
