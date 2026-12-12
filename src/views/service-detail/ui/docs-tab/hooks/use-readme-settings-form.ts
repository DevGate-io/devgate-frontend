'use client';

import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useMutation, useQueryClient } from 'react-query';
import type { ReadmeSettingsType } from '@/entities/readme';
import { README_QUERY_KEYS } from '@/shared/api/readme/query-keys';
import { updateReadmeSettings } from '@/shared/api/readme/update-readme-settings';
import { getApiErrorMessage } from '@/shared/lib/get-api-error-message';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';

export type ReadmeSettingsFormValuesType = {
	integrationId: string | null;
	repoFullName: string;
	branch: string;
	outputPath: string;
	enabled: boolean;
	reviewRequired: boolean;
	autoCommit: boolean;
	commitMode: 'direct' | 'pull_request';
	commitMarker: string;
	skipCi: boolean;
	triggerMode: 'every_push' | 'relevant_changes' | 'manual';
	cooldownSeconds: number;
	templateId: string | null;
	providerId: string | null;
	model: string | null;
};

type UseReadmeSettingsFormParams = {
	serviceId: string;
	settings: ReadmeSettingsType;
	onSuccess: () => void;
};

export const useReadmeSettingsForm = ({
	serviceId,
	settings,
	onSuccess,
}: UseReadmeSettingsFormParams) => {
	const queryClient = useQueryClient();
	const form = useForm<ReadmeSettingsFormValuesType>({
		mode: 'controlled',
		validateInputOnBlur: true,
		initialValues: {
			integrationId: settings.integrationId,
			repoFullName: settings.repoFullName ?? '',
			branch: settings.branch,
			outputPath: settings.outputPath,
			enabled: settings.enabled,
			reviewRequired: settings.reviewRequired,
			autoCommit: settings.autoCommit,
			commitMode: settings.commitMode,
			commitMarker: settings.commitMarker,
			skipCi: settings.skipCi,
			triggerMode: settings.triggerMode,
			cooldownSeconds: settings.cooldownSeconds,
			templateId: settings.template?.id ?? null,
			providerId: settings.provider?.id ?? null,
			model: settings.model ?? null,
		},
		validate: {
			integrationId: (value, values) =>
				values.enabled && !value
					? README_DOCS_LABELS.integrationRequired
					: null,
			repoFullName: (value, values) =>
				values.enabled && value.trim().length === 0
					? README_DOCS_LABELS.repoRequired
					: null,
			branch: (value) =>
				value.trim().length === 0 ? README_DOCS_LABELS.branchRequired : null,
			outputPath: (value) => {
				if (value.trim().length === 0) {
					return README_DOCS_LABELS.pathRequired;
				}
				return value.endsWith('.md') ? null : 'Путь должен оканчиваться на .md';
			},
			commitMarker: (value) =>
				value.trim().length < 3 ? README_DOCS_LABELS.markerRequired : null,
		},
	});

	const mutation = useMutation(
		(values: ReadmeSettingsFormValuesType) =>
			updateReadmeSettings(serviceId, {
				...values,
				repoFullName: values.repoFullName.trim() || null,
			}),
		{
			onSuccess: async () => {
				notifications.show({
					color: 'green',
					title: README_DOCS_LABELS.settingsSuccessTitle,
					message: README_DOCS_LABELS.settingsSuccessMessage,
				});
				await queryClient.invalidateQueries([
					README_QUERY_KEYS.SETTINGS,
					serviceId,
				]);
				onSuccess();
			},
			onError: (error) => {
				notifications.show({
					color: 'danger',
					title: README_DOCS_LABELS.settingsErrorTitle,
					message: getApiErrorMessage(error, README_DOCS_LABELS.errorMessage),
				});
			},
		},
	);

	return {
		form,
		isLoading: mutation.isLoading,
		handleSubmit: form.onSubmit((values) => mutation.mutate(values)),
	};
};
