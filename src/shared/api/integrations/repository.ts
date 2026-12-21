import type { IntegrationType } from '@/entities/integration';
import { apiClient } from '@/shared/api/client';
import type {
	ConnectIntegrationResponseType,
	CreateIntegrationDtoType,
	IntegrationRepositoryType,
	UpdateIntegrationDtoType,
} from '@/shared/api/integrations/types';
import { API_URLS } from '@/shared/config/api-urls';

export const integrationsRepository = {
	async list(): Promise<IntegrationType[]> {
		try {
			const response = await apiClient.get<IntegrationType[]>(
				API_URLS.integrations,
			);

			return response.data;
		} catch (error) {
			console.error(error);

			return [];
		}
	},

	async create(dto: CreateIntegrationDtoType): Promise<IntegrationType> {
		const response = await apiClient.post<IntegrationType>(
			API_URLS.integrations,
			dto,
		);
		return response.data;
	},

	async update(
		id: string,
		dto: UpdateIntegrationDtoType,
	): Promise<IntegrationType> {
		const response = await apiClient.patch<IntegrationType>(
			`${API_URLS.integrations}/${id}`,
			dto,
		);

		return response.data;
	},

	async delete(id: string): Promise<void> {
		await apiClient.delete(`${API_URLS.integrations}/${id}`);
	},

	async connect(
		id: string,
		accessToken: string,
	): Promise<ConnectIntegrationResponseType> {
		const response = await apiClient.post<ConnectIntegrationResponseType>(
			`${API_URLS.integrations}/${id}/token`,
			{ accessToken },
		);

		return response.data;
	},

	async getRepositories(id: string): Promise<IntegrationRepositoryType[]> {
		const response = await apiClient.get<IntegrationRepositoryType[]>(
			`${API_URLS.integrations}/${id}/repos`,
		);

		return response.data;
	},
};
