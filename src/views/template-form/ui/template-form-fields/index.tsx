'use client';

import { Input, Select, TagsInput, Textarea, TextInput } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { TEMPLATE_FORM_LABELS } from '@/views/template-form/constants';
import type { TemplateFormStateType } from '@/views/template-form/types';
import { RepoPicker } from '@/views/template-form/ui/repo-picker';
import { useRepoSelection } from '@/views/template-form/ui/template-form-fields/hooks/use-repo-selection';

type TemplateFormFieldsProps = {
	form: UseFormReturnType<TemplateFormStateType>;
	integrations: IntegrationType[];
};

export const TemplateFormFields: FC<TemplateFormFieldsProps> = ({
	form,
	integrations,
}) => {
	const { integrationId, selectedRepo, handlers } = useRepoSelection(form);

	const integrationOptions = integrations.map((integration) => ({
		value: integration.id,
		label: integration.name,
	}));

	return (
		<>
			<TextInput
				{...form.getInputProps('name')}
				label={TEMPLATE_FORM_LABELS.nameLabel}
				placeholder={TEMPLATE_FORM_LABELS.namePlaceholder}
				required
			/>
			<TextInput
				{...form.getInputProps('slug')}
				label={TEMPLATE_FORM_LABELS.slugLabel}
				placeholder={TEMPLATE_FORM_LABELS.slugPlaceholder}
				description={TEMPLATE_FORM_LABELS.slugDescription}
				required
			/>
			<Textarea
				{...form.getInputProps('description')}
				label={TEMPLATE_FORM_LABELS.descriptionLabel}
				placeholder={TEMPLATE_FORM_LABELS.descriptionPlaceholder}
				autosize
				minRows={2}
				maxRows={4}
			/>
			<TagsInput
				{...form.getInputProps('tags')}
				label={TEMPLATE_FORM_LABELS.tagsLabel}
				placeholder={TEMPLATE_FORM_LABELS.tagsPlaceholder}
			/>

			<Select
				{...form.getInputProps('integrationId')}
				label={TEMPLATE_FORM_LABELS.integrationLabel}
				placeholder={TEMPLATE_FORM_LABELS.integrationPlaceholder}
				data={integrationOptions}
				value={integrationId || null}
				onChange={handlers.handleIntegrationChange}
				searchable
				required
			/>

			<Input.Wrapper
				label={TEMPLATE_FORM_LABELS.repoLabel}
				description={TEMPLATE_FORM_LABELS.repoDescription}
				error={form.errors.templateOwner ?? form.errors.templateRepo}
				required
			>
				<RepoPicker
					integrationId={integrationId}
					selectedOwner={selectedRepo?.owner ?? ''}
					selectedRepo={selectedRepo?.repo ?? ''}
					onSelect={handlers.handleSelectRepo}
				/>
			</Input.Wrapper>
		</>
	);
};
