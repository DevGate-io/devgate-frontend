'use client';

import { Alert, Button, Group, Modal, Select, Switch } from '@mantine/core';
import type { FC } from 'react';
import type {
	ReadmeProviderSummaryType,
	ReadmeProviderType,
	ReadmeTemplateType,
} from '@/entities/readme';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import { useGenerateModal } from '@/views/service-detail/ui/docs-tab/hooks/use-generate-modal';
import css from './index.module.css';

type GenerateModalProps = {
	opened: boolean;
	serviceId: string;
	serviceProvider: ReadmeProviderSummaryType | null;
	serviceModel: string | null;
	templates: ReadmeTemplateType[];
	providers: ReadmeProviderType[];
	isAdmin: boolean;
	onClose: () => void;
};

export const GenerateModal: FC<GenerateModalProps> = ({
	opened,
	serviceId,
	serviceProvider,
	serviceModel,
	templates,
	providers,
	isAdmin,
	onClose,
}) => {
	const {
		form,
		isLoading,
		handleSubmit,
		templateOptions,
		providerOptions,
		selectedProvider,
		modelOptions,
		inheritedModel,
		handleProviderChange,
	} = useGenerateModal({
		serviceId,
		serviceProvider,
		serviceModel,
		templates,
		providers,
		onClose,
	});

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={README_DOCS_LABELS.generateTitle}
		>
			<form className={css.form} onSubmit={handleSubmit}>
				<Select
					label={README_DOCS_LABELS.templateOption}
					placeholder={README_DOCS_LABELS.defaultOption}
					data={templateOptions}
					clearable
					{...form.getInputProps('templateId')}
				/>
				{isAdmin && (
					<Select
						label={README_DOCS_LABELS.providerOption}
						placeholder={README_DOCS_LABELS.defaultOption}
						data={providerOptions}
						clearable
						{...form.getInputProps('providerId')}
						onChange={handleProviderChange}
					/>
				)}
				{isAdmin && selectedProvider && (
					<Select
						label={README_DOCS_LABELS.modelOption}
						placeholder={inheritedModel ?? selectedProvider.model}
						data={modelOptions}
						clearable
						{...form.getInputProps('model')}
					/>
				)}
				<Alert color='yellow' variant='light'>
					{README_DOCS_LABELS.generateReviewHint}
				</Alert>
				{isAdmin && (
					<Switch
						label={README_DOCS_LABELS.force}
						description={README_DOCS_LABELS.forceHint}
						{...form.getInputProps('force', { type: 'checkbox' })}
					/>
				)}
				<Group justify='flex-end'>
					<Button variant='default' onClick={onClose} type='button'>
						{README_DOCS_LABELS.cancel}
					</Button>
					<Button type='submit' loading={isLoading}>
						{README_DOCS_LABELS.generateSubmit}
					</Button>
				</Group>
			</form>
		</Modal>
	);
};
