import type {
	ReadmeCommitMode,
	ReadmeSettingsType,
	ReadmeTriggerMode,
} from '@/entities/readme';
import { apiClient } from '@/shared/api/client';
import { API_URLS } from '@/shared/config/api-urls';

export type ReadmeSettingsUpsertType = {
	integrationId: string | null;
	repoFullName: string | null;
	branch: string;
	outputPath: string;
	enabled: boolean;
	reviewRequired: boolean;
	autoCommit: boolean;
	commitMode: ReadmeCommitMode;
	commitMarker: string;
	skipCi: boolean;
	triggerMode: ReadmeTriggerMode;
	cooldownSeconds: number;
	templateId: string | null;
	providerId: string | null;
	model?: string | null;
};

export const updateReadmeSettings = async (
	serviceId: string,
	dto: ReadmeSettingsUpsertType,
): Promise<ReadmeSettingsType> => {
	const response = await apiClient.put<ReadmeSettingsType>(
		`${API_URLS.readme}/services/${serviceId}/settings`,
		dto,
	);

	return response.data;
};
