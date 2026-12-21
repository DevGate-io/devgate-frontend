import axios from 'axios';
import type {
	CurrentReadmeType,
	ReadmeGenerationEventType,
	ReadmeGenerationSummaryType,
	ReadmeGenerationType,
	ReadmeProviderType,
	ReadmePushEventType,
	ReadmeSettingsType,
	ReadmeTemplateType,
} from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import type {
	DiscoverReadmeModelsType,
	GenerateReadmeType,
	ReadmeGenerationAcceptedType,
	ReadmeGenerationContentUpdateType,
	ReadmeGenerationsPageType,
	ReadmeGenerationsParamsType,
	ReadmeProviderCreateType,
	ReadmeProviderTestType,
	ReadmeProviderUpdateType,
	ReadmePushEventsFiltersType,
	ReadmeSettingsUpsertType,
	ReadmeTemplateCreateType,
	ReadmeTemplateUpdateType,
} from '@/shared/api/readme/types';
import { API_URLS } from '@/shared/config/api-urls';

export const readmeRepository = {
	async approveGeneration(
		generationId: string,
		comment?: string | null,
	): Promise<ReadmeGenerationType> {
		const response = await apiClient.post<ReadmeGenerationType>(
			`${API_URLS.readme}/generations/${generationId}/approve`,
			{ comment: comment ?? null },
		);

		return response.data;
	},

	async cancelGeneration(generationId: string): Promise<void> {
		await apiClient.post(
			`${API_URLS.readme}/generations/${generationId}/cancel`,
		);
	},

	async createProvider(
		dto: ReadmeProviderCreateType,
	): Promise<ReadmeProviderType> {
		const response = await apiClient.post<ReadmeProviderType>(
			`${API_URLS.readme}/llm/providers`,
			dto,
		);

		return response.data;
	},

	async createTemplate(
		dto: ReadmeTemplateCreateType,
	): Promise<ReadmeTemplateType> {
		const response = await apiClient.post<ReadmeTemplateType>(
			`${API_URLS.readme}/templates`,
			dto,
		);

		return response.data;
	},

	async deleteProvider(providerId: string): Promise<void> {
		await apiClient.delete(`${API_URLS.readme}/llm/providers/${providerId}`);
	},

	async deleteTemplate(templateId: string): Promise<void> {
		await apiClient.delete(`${API_URLS.readme}/templates/${templateId}`);
	},

	async discoverModels(dto: DiscoverReadmeModelsType): Promise<string[]> {
		const response = await apiClient.post<string[]>(
			`${API_URLS.readme}/llm/providers/discover-models`,
			dto,
		);
		return response.data;
	},

	async generate(
		serviceId: string,
		dto: GenerateReadmeType,
	): Promise<ReadmeGenerationAcceptedType> {
		const response = await apiClient.post<ReadmeGenerationAcceptedType>(
			`${API_URLS.readme}/services/${serviceId}/generate`,
			dto,
		);

		return response.data;
	},

	async getCurrent(serviceId: string): Promise<CurrentReadmeType | null> {
		try {
			const response = await apiClient.get<CurrentReadmeType>(
				`${API_URLS.readme}/services/${serviceId}/readme`,
			);

			return response.data;
		} catch (error) {
			if (axios.isAxiosError(error) && error.response?.status === 404) {
				return null;
			}

			throw error;
		}
	},

	async getGeneration(generationId: string): Promise<ReadmeGenerationType> {
		const response = await apiClient.get<ReadmeGenerationType>(
			`${API_URLS.readme}/generations/${generationId}`,
		);

		return response.data;
	},

	async getGenerationEvents(
		generationId: string,
	): Promise<ReadmeGenerationEventType[]> {
		const response = await apiClient.get<ReadmeGenerationEventType[]>(
			`${API_URLS.readme}/generations/${generationId}/events`,
			{ params: { limit: 200 } },
		);

		return response.data;
	},

	async getGenerations(
		serviceId: string,
		{ limit, offset }: ReadmeGenerationsParamsType,
	): Promise<ReadmeGenerationsPageType> {
		const response = await apiClient.get<ReadmeGenerationSummaryType[]>(
			`${API_URLS.readme}/services/${serviceId}/generations`,
			{ params: { limit, offset } },
		);
		const total = Number(response.headers['x-total-count']);

		return {
			items: response.data,
			total: Number.isFinite(total) ? total : response.data.length,
		};
	},

	async getProviders(includeInactive = false): Promise<ReadmeProviderType[]> {
		const response = await apiClient.get<ReadmeProviderType[]>(
			`${API_URLS.readme}/llm/providers`,
			{
				params: includeInactive ? { include_inactive: true } : undefined,
			},
		);

		return response.data;
	},

	async getPushEvents(
		filters: ReadmePushEventsFiltersType = {},
	): Promise<ReadmePushEventType[]> {
		const response = await apiClient.get<ReadmePushEventType[]>(
			`${API_URLS.readme}/push-events`,
			{ params: { ...filters, limit: 50 } },
		);

		return response.data;
	},

	async getSettings(serviceId: string): Promise<ReadmeSettingsType> {
		const response = await apiClient.get<ReadmeSettingsType>(
			`${API_URLS.readme}/services/${serviceId}/settings`,
		);

		return response.data;
	},

	async getTemplates(includeInactive = false): Promise<ReadmeTemplateType[]> {
		const response = await apiClient.get<ReadmeTemplateType[]>(
			`${API_URLS.readme}/templates`,
			{
				params: includeInactive ? { include_inactive: true } : undefined,
			},
		);

		return response.data;
	},

	async rejectGeneration(
		generationId: string,
		comment?: string | null,
	): Promise<ReadmeGenerationType> {
		const response = await apiClient.post<ReadmeGenerationType>(
			`${API_URLS.readme}/generations/${generationId}/reject`,
			{ comment: comment ?? null },
		);

		return response.data;
	},

	async retryGeneration(
		generationId: string,
	): Promise<ReadmeGenerationAcceptedType> {
		const response = await apiClient.post<ReadmeGenerationAcceptedType>(
			`${API_URLS.readme}/generations/${generationId}/retry`,
		);

		return response.data;
	},

	async testProvider(providerId: string): Promise<ReadmeProviderTestType> {
		const response = await apiClient.post<ReadmeProviderTestType>(
			`${API_URLS.readme}/llm/providers/${providerId}/test`,
		);

		return response.data;
	},

	async updateGenerationContent(
		generationId: string,
		dto: ReadmeGenerationContentUpdateType,
	): Promise<ReadmeGenerationType> {
		const response = await apiClient.patch<ReadmeGenerationType>(
			`${API_URLS.readme}/generations/${generationId}/content`,
			dto,
		);

		return response.data;
	},

	async updateProvider(
		providerId: string,
		dto: ReadmeProviderUpdateType,
	): Promise<ReadmeProviderType> {
		const response = await apiClient.patch<ReadmeProviderType>(
			`${API_URLS.readme}/llm/providers/${providerId}`,
			dto,
		);

		return response.data;
	},

	async updateSettings(
		serviceId: string,
		dto: ReadmeSettingsUpsertType,
	): Promise<ReadmeSettingsType> {
		const response = await apiClient.put<ReadmeSettingsType>(
			`${API_URLS.readme}/services/${serviceId}/settings`,
			dto,
		);

		return response.data;
	},

	async updateTemplate(
		templateId: string,
		dto: ReadmeTemplateUpdateType,
	): Promise<ReadmeTemplateType> {
		const response = await apiClient.patch<ReadmeTemplateType>(
			`${API_URLS.readme}/templates/${templateId}`,
			dto,
		);

		return response.data;
	},
};
