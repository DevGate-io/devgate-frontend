'use client';

import {
	Button,
	Group,
	Modal,
	PasswordInput,
	Select,
	Switch,
	TagsInput,
	Text,
	TextInput,
} from '@mantine/core';
import type { FC } from 'react';
import type { ReadmeProviderType } from '@/entities/readme';
import { README_PROVIDER_KIND_LABEL } from '@/entities/readme/labels';
import { getApiErrorMessage } from '@/shared/lib/get-api-error-message';
import { SETTINGS_LLM_LABELS } from '@/views/settings-llm/constants';
import {
	type ReadmeProviderFormSubmitType,
	useReadmeProviderForm,
} from '@/views/settings-llm/hooks/use-readme-provider-form';
import css from './index.module.css';

type ProviderFormModalProps = {
	opened: boolean;
	provider?: ReadmeProviderType;
	loading: boolean;
	onClose: () => void;
	onSubmit: (dto: ReadmeProviderFormSubmitType) => Promise<void>;
};

export const ProviderFormModal: FC<ProviderFormModalProps> = ({
	opened,
	provider,
	loading,
	onClose,
	onSubmit,
}) => {
	const {
		form,
		handleSubmit,
		models,
		discoveryError,
		isDiscovering,
		loadModels,
		handleModelsChange,
	} = useReadmeProviderForm({ provider, onSubmit });
	const labels = SETTINGS_LLM_LABELS.providerForm;
	const kindOptions = Object.entries(README_PROVIDER_KIND_LABEL).map(
		([value, label]) => ({ value, label }),
	);

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={
				provider
					? SETTINGS_LLM_LABELS.providerForm.editTitle
					: SETTINGS_LLM_LABELS.providerForm.createTitle
			}
			size='lg'
		>
			<form className={css.form} onSubmit={handleSubmit}>
				<TextInput
					label={SETTINGS_LLM_LABELS.providerForm.name}
					{...form.getInputProps('name')}
				/>
				<Select
					label={SETTINGS_LLM_LABELS.providerForm.kind}
					data={kindOptions}
					allowDeselect={false}
					{...form.getInputProps('kind')}
				/>
				<TextInput
					label={SETTINGS_LLM_LABELS.providerForm.baseUrl}
					{...form.getInputProps('baseUrl')}
				/>
				<TextInput
					label={labels.chatPath}
					placeholder={labels.chatPathPlaceholder}
					description={labels.chatPathHint}
					maxLength={512}
					{...form.getInputProps('chatPath')}
				/>
				<Switch
					label={labels.customKeyHeader}
					{...form.getInputProps('useCustomKeyHeader', { type: 'checkbox' })}
				/>
				{form.values.useCustomKeyHeader && (
					<TextInput
						label={labels.keyHeaderName}
						placeholder={labels.keyHeaderPlaceholder}
						description={labels.keyHeaderHint}
						maxLength={128}
						{...form.getInputProps('apiKeyHeader')}
					/>
				)}
				<PasswordInput
					label={SETTINGS_LLM_LABELS.providerForm.apiKey}
					description={SETTINGS_LLM_LABELS.providerForm.apiKeyHint}
					{...form.getInputProps('apiKey')}
				/>
				<Button
					type='button'
					variant='light'
					disabled={!form.values.baseUrl.trim()}
					loading={isDiscovering}
					onClick={loadModels}
				>
					{labels.loadModels}
				</Button>
				{Boolean(discoveryError) && (
					<Text component='p' c='red' role='alert'>
						{getApiErrorMessage(discoveryError, labels.loadModelsError)}
					</Text>
				)}
				{models?.length === 0 && <Text component='p'>{labels.noModels}</Text>}
				<TagsInput
					label={labels.models}
					description={labels.modelsHint}
					data={models ?? []}
					value={form.values.models}
					onChange={handleModelsChange}
					acceptValueOnBlur={false}
					maxTags={250}
					limit={30}
				/>
				<Select
					label={labels.model}
					data={form.values.models}
					value={form.values.model || null}
					onChange={(value) => form.setFieldValue('model', value ?? '')}
					error={form.errors.model}
					allowDeselect={false}
				/>
				<Group gap='lg'>
					<Switch
						label={SETTINGS_LLM_LABELS.providerForm.default}
						{...form.getInputProps('isDefault', { type: 'checkbox' })}
					/>
					{provider && (
						<>
							<Switch
								label={SETTINGS_LLM_LABELS.providerForm.active}
								{...form.getInputProps('isActive', { type: 'checkbox' })}
							/>
							<Switch
								label={SETTINGS_LLM_LABELS.providerForm.clearApiKey}
								{...form.getInputProps('clearApiKey', {
									type: 'checkbox',
								})}
							/>
						</>
					)}
				</Group>
				<Group justify='flex-end'>
					<Button variant='default' type='button' onClick={onClose}>
						{SETTINGS_LLM_LABELS.common.cancel}
					</Button>
					<Button type='submit' loading={loading}>
						{provider
							? SETTINGS_LLM_LABELS.common.save
							: SETTINGS_LLM_LABELS.common.create}
					</Button>
				</Group>
			</form>
		</Modal>
	);
};
