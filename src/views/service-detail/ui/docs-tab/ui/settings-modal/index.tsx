'use client';

import {
	Button,
	Group,
	Modal,
	NumberInput,
	Select,
	SimpleGrid,
	Switch,
	TextInput,
} from '@mantine/core';
import type { FC } from 'react';
import { IntegrationKind, type IntegrationType } from '@/entities/integration';
import type {
	ReadmeProviderType,
	ReadmeSettingsType,
	ReadmeTemplateType,
} from '@/entities/readme';
import {
	README_COMMIT_MODE_LABEL,
	README_DOCS_LABELS,
	README_TRIGGER_MODE_LABEL,
} from '@/views/service-detail/ui/docs-tab/constants';
import { useReadmeSettingsForm } from '@/views/service-detail/ui/docs-tab/hooks/use-readme-settings-form';
import css from './index.module.css';

type SettingsModalProps = {
	opened: boolean;
	serviceId: string;
	settings: ReadmeSettingsType;
	templates: ReadmeTemplateType[];
	providers: ReadmeProviderType[];
	integrations: IntegrationType[];
	onClose: () => void;
};

export const SettingsModal: FC<SettingsModalProps> = ({
	opened,
	serviceId,
	settings,
	templates,
	providers,
	integrations,
	onClose,
}) => {
	const { form, isLoading, handleSubmit } = useReadmeSettingsForm({
		serviceId,
		settings,
		onSuccess: onClose,
	});

	const integrationOptions = integrations
		.filter((integration) => integration.kind === IntegrationKind.SCM)
		.map((integration) => ({
			value: integration.id,
			label: integration.name,
		}));
	const templateOptions = templates.map((template) => ({
		value: template.id,
		label: template.isDefault
			? `${template.name} · по умолчанию`
			: template.name,
	}));
	const providerOptions = providers.map((provider) => ({
		value: provider.id,
		label: provider.isDefault
			? `${provider.name} · по умолчанию`
			: provider.name,
	}));

	const selectedProvider = providers.find(
		({ id }) => id === form.values.providerId,
	);
	const modelOptions =
		selectedProvider?.models ??
		(selectedProvider ? [selectedProvider.model] : []);

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={README_DOCS_LABELS.settingsTitle}
			size='lg'
		>
			<form className={css.form} onSubmit={handleSubmit}>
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
						onChange={(providerId) =>
							form.setValues({ providerId, model: null })
						}
					/>
					<Select
						label={README_DOCS_LABELS.modelOption}
						placeholder={
							selectedProvider?.model ?? README_DOCS_LABELS.defaultOption
						}
						data={modelOptions}
						disabled={!selectedProvider}
						clearable
						{...form.getInputProps('model')}
					/>
					<Select
						label={README_DOCS_LABELS.triggerMode}
						data={Object.entries(README_TRIGGER_MODE_LABEL).map(
							([value, label]) => ({ value, label }),
						)}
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
						data={Object.entries(README_COMMIT_MODE_LABEL).map(
							([value, label]) => ({
								value,
								label,
								disabled: value === 'pull_request',
							}),
						)}
						allowDeselect={false}
						{...form.getInputProps('commitMode')}
					/>
					<TextInput
						label={README_DOCS_LABELS.commitMarker}
						{...form.getInputProps('commitMarker')}
					/>
				</SimpleGrid>

				<Group gap='lg' align='flex-start'>
					<Switch
						label={README_DOCS_LABELS.enabled}
						{...form.getInputProps('enabled', { type: 'checkbox' })}
					/>
					<Switch
						label={README_DOCS_LABELS.reviewRequired}
						description={README_DOCS_LABELS.reviewRequiredHint}
						{...form.getInputProps('reviewRequired', {
							type: 'checkbox',
						})}
					/>
					{!form.values.reviewRequired && (
						<Switch
							label={README_DOCS_LABELS.autoCommitNoReview}
							description={README_DOCS_LABELS.autoCommitHint}
							{...form.getInputProps('autoCommit', {
								type: 'checkbox',
							})}
						/>
					)}
					<Switch
						label={README_DOCS_LABELS.skipCi}
						{...form.getInputProps('skipCi', { type: 'checkbox' })}
					/>
				</Group>

				<Group justify='flex-end'>
					<Button variant='default' onClick={onClose} type='button'>
						{README_DOCS_LABELS.cancel}
					</Button>
					<Button type='submit' loading={isLoading}>
						{README_DOCS_LABELS.save}
					</Button>
				</Group>
			</form>
		</Modal>
	);
};
