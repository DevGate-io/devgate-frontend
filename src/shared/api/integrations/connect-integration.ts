'use server';

import type { IntegrationType } from '@/entities/integration';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type ConnectIntegrationResponseType = {
	integration: IntegrationType;
	webhookUrl: string | null;
	webhookSecret: string | null;
};

export const connectIntegration = async (
	id: string,
	accessToken: string,
): Promise<ConnectIntegrationResponseType> => {
	const response = await apiClient.post<ConnectIntegrationResponseType>(
		`${API_URLS.integrations}/${id}/token`,
		{ accessToken },
	);

	return response.data;
};
