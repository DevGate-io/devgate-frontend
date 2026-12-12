'use client';

import {
	Button,
	Group,
	Modal,
	PasswordInput,
	Select,
	Switch,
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
import { ProviderFlags } from '@/views/settings-llm/ui/provider-form-modal/ui/provider-flags';
import { ProviderModelsFields } from '@/views/settings-llm/ui/provider-form-modal/ui/provider-models-fields';
import css from './index.module.css';

const PROVIDER_KIND_OPTIONS = Object.entries(README_PROVIDER_KIND_LABEL).map(
	([value, label]) => ({ value, label }),
);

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

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={provider ? labels.editTitle : labels.createTitle}
			size='lg'
		>
			<form className={css.form} onSubmit={handleSubmit}>
				<TextInput label={labels.name} {...form.getInputProps('name')} />
				<Select
					label={labels.kind}
					data={PROVIDER_KIND_OPTIONS}
					allowDeselect={false}
					{...form.getInputProps('kind')}
				/>
				<TextInput label={labels.baseUrl} {...form.getInputProps('baseUrl')} />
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
					label={labels.apiKey}
					description={labels.apiKeyHint}
					{...form.getInputProps('apiKey')}
				/>

				<ProviderModelsFields
					models={models}
					modelOptions={form.values.models}
					modelValue={form.values.model}
					modelError={form.errors.model}
					discoveryErrorMessage={
						discoveryError
							? getApiErrorMessage(discoveryError, labels.loadModelsError)
							: null
					}
					isDiscovering={isDiscovering}
					isDiscoverDisabled={!form.values.baseUrl.trim()}
					isNoModels={models?.length === 0}
					onLoadModels={loadModels}
					onModelsChange={handleModelsChange}
					onModelChange={(value) => form.setFieldValue('model', value ?? '')}
				/>

				<ProviderFlags form={form} isEditMode={provider != null} />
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
