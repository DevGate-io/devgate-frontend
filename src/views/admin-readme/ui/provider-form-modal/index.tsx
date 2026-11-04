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
import { ADMIN_README_LABELS } from '@/views/admin-readme/constants';
import {
	type ReadmeProviderFormSubmitType,
	useReadmeProviderForm,
} from '@/views/admin-readme/hooks/use-readme-provider-form';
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
					? ADMIN_README_LABELS.providerForm.editTitle
					: ADMIN_README_LABELS.providerForm.createTitle
			}
			size='lg'
		>
			<form className={css.form} onSubmit={handleSubmit}>
				<TextInput
					label={ADMIN_README_LABELS.providerForm.name}
					{...form.getInputProps('name')}
				/>
				<Select
					label={ADMIN_README_LABELS.providerForm.kind}
					data={kindOptions}
					allowDeselect={false}
					{...form.getInputProps('kind')}
				/>
				<TextInput
					label={ADMIN_README_LABELS.providerForm.baseUrl}
					{...form.getInputProps('baseUrl')}
				/>
				<TextInput
					label={ADMIN_README_LABELS.providerForm.model}
					{...form.getInputProps('model')}
				/>
				<PasswordInput
					label={ADMIN_README_LABELS.providerForm.apiKey}
					description={ADMIN_README_LABELS.providerForm.apiKeyHint}
					{...form.getInputProps('apiKey')}
				/>
				<Group gap='lg'>
					<Switch
						label={ADMIN_README_LABELS.providerForm.default}
						{...form.getInputProps('isDefault', { type: 'checkbox' })}
					/>
					{provider && (
						<>
							<Switch
								label={ADMIN_README_LABELS.providerForm.active}
								{...form.getInputProps('isActive', { type: 'checkbox' })}
							/>
							<Switch
								label={ADMIN_README_LABELS.providerForm.clearApiKey}
								{...form.getInputProps('clearApiKey', {
									type: 'checkbox',
								})}
							/>
						</>
					)}
				</Group>
				<Group justify='flex-end'>
					<Button variant='default' type='button' onClick={onClose}>
						{ADMIN_README_LABELS.common.cancel}
					</Button>
					<Button type='submit' loading={loading}>
						{provider
							? ADMIN_README_LABELS.common.save
							: ADMIN_README_LABELS.common.create}
					</Button>
				</Group>
			</form>
		</Modal>
	);
};
