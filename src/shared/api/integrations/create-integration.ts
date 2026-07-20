'use server';

import { revalidatePath } from 'next/cache';
import type {
	IntegrationKind,
	IntegrationStatus,
	IntegrationType,
} from '@/entities/integration';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';
import { pageConfig } from '@/shared/config/page.config';

export type CreateIntegrationDtoType = {
	name: string;
	provider: string;
	kind: IntegrationKind;
	status: IntegrationStatus;
	description: string;
	configUrl?: string;
	docsUrl?: string;
};

export const createIntegration = async (
	dto: CreateIntegrationDtoType,
): Promise<IntegrationType> => {
	const response = await apiClient.post<IntegrationType>(
		API_URLS.integrations,
		dto,
	);
	revalidatePath(pageConfig.adminIntegrations);
	return response.data;
};
