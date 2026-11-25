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
	const { form, handleSubmit } = useReadmeProviderForm({ provider, onSubmit });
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
					label={SETTINGS_LLM_LABELS.providerForm.model}
					{...form.getInputProps('model')}
				/>
				<PasswordInput
					label={SETTINGS_LLM_LABELS.providerForm.apiKey}
					description={SETTINGS_LLM_LABELS.providerForm.apiKeyHint}
					{...form.getInputProps('apiKey')}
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
