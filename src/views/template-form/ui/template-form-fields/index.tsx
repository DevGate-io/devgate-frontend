'use client';

import { Input, Select, TagsInput } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { BaseFormFields } from '@/shared/ui/base-form-fields';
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
			<BaseFormFields form={form} labels={TEMPLATE_FORM_LABELS} />
			<TagsInput
				{...form.getInputProps('tags')}
				label={TEMPLATE_FORM_LABELS.tags.label}
				placeholder={TEMPLATE_FORM_LABELS.tags.placeholder}
			/>

			<Select
				{...form.getInputProps('integrationId')}
				label={TEMPLATE_FORM_LABELS.integration.label}
				placeholder={TEMPLATE_FORM_LABELS.integration.placeholder}
				data={integrationOptions}
				value={integrationId || null}
				onChange={handlers.handleIntegrationChange}
				searchable
				required
			/>

			<Input.Wrapper
				label={TEMPLATE_FORM_LABELS.repo.label}
				description={TEMPLATE_FORM_LABELS.repo.description}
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
