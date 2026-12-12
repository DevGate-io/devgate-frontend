'use client';

import { NumberInput, Select, SimpleGrid, TextInput } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import type { ReadmeSettingsFormValuesType } from '@/views/service-detail/ui/docs-tab/hooks/use-readme-settings-form';

type SelectOptionType = {
	value: string;
	label: string;
	disabled?: boolean;
};

type SettingsModalFieldsProps = {
	form: UseFormReturnType<ReadmeSettingsFormValuesType>;
	integrationOptions: SelectOptionType[];
	templateOptions: SelectOptionType[];
	providerOptions: SelectOptionType[];
	modelOptions: string[];
	selectedProviderModel: string | null;
	modelDisabled: boolean;
	triggerModeOptions: SelectOptionType[];
	commitModeOptions: SelectOptionType[];
	onProviderChange: (providerId: string | null) => void;
};

export const SettingsModalFields: FC<SettingsModalFieldsProps> = ({
	form,
	integrationOptions,
	templateOptions,
	providerOptions,
	modelOptions,
	selectedProviderModel,
	modelDisabled,
	triggerModeOptions,
	commitModeOptions,
	onProviderChange,
}) => {
	return (
		<SimpleGrid cols={{ base: 1, sm: 2 }} spacing='md'>
			<Select
				label={README_DOCS_LABELS.integration}
				placeholder={README_DOCS_LABELS.selectPlaceholder}
				data={integrationOptions}
				clearable
				{...form.getInputProps('integrationId')}
			/>
			<TextInput
				label={README_DOCS_LABELS.repo}
				placeholder={README_DOCS_LABELS.repositoryPlaceholder}
				{...form.getInputProps('repoFullName')}
			/>
			<TextInput
				label={README_DOCS_LABELS.branch}
				{...form.getInputProps('branch')}
			/>
			<TextInput
				label={README_DOCS_LABELS.outputPath}
				{...form.getInputProps('outputPath')}
			/>
			<Select
				label={README_DOCS_LABELS.templateOption}
				placeholder={README_DOCS_LABELS.defaultOption}
				data={templateOptions}
				clearable
				{...form.getInputProps('templateId')}
			/>
			<Select
				label={README_DOCS_LABELS.providerOption}
				placeholder={README_DOCS_LABELS.defaultOption}
				data={providerOptions}
				clearable
				{...form.getInputProps('providerId')}
				onChange={onProviderChange}
			/>
			<Select
				label={README_DOCS_LABELS.modelOption}
				placeholder={selectedProviderModel ?? README_DOCS_LABELS.defaultOption}
				data={modelOptions}
				disabled={modelDisabled}
				clearable
				{...form.getInputProps('model')}
			/>
			<Select
				label={README_DOCS_LABELS.triggerMode}
				data={triggerModeOptions}
				allowDeselect={false}
				{...form.getInputProps('triggerMode')}
			/>
			<NumberInput
				label={README_DOCS_LABELS.cooldown}
				min={0}
				max={86400}
				{...form.getInputProps('cooldownSeconds')}
			/>
			<Select
				label={README_DOCS_LABELS.commitMode}
				data={commitModeOptions}
				allowDeselect={false}
				{...form.getInputProps('commitMode')}
			/>
			<TextInput
				label={README_DOCS_LABELS.commitMarker}
				{...form.getInputProps('commitMarker')}
			/>
		</SimpleGrid>
	);
};
