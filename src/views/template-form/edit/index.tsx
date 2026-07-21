'use client';

import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import type { TemplateType } from '@/entities/template';
import { FormActions } from '@/shared/ui/form-actions';
import { PageHeader } from '@/shared/ui/page-header';
import { TEMPLATE_FORM_LABELS } from '@/views/template-form/constants';
import { useUpdateTemplateForm } from '@/views/template-form/hooks/use-update-template-form';
import css from '@/views/template-form/index.module.css';
import { TemplateFormFields } from '@/views/template-form/ui/template-form-fields';

type EditTemplateViewProps = {
	template: TemplateType;
	integrations: IntegrationType[];
};

export const EditTemplateView: FC<EditTemplateViewProps> = ({
	template,
	integrations,
}) => {
	const { form, handlers, state } = useUpdateTemplateForm(template);

	return (
		<div className={css.root}>
			<PageHeader
				title={`${TEMPLATE_FORM_LABELS.editTitle}: ${template.name}`}
				description={TEMPLATE_FORM_LABELS.editDescription}
			/>

			<form
				className={css.form}
				onSubmit={form.onSubmit(handlers.handleSubmit)}
			>
				<TemplateFormFields form={form} integrations={integrations} />

				<FormActions
					submitLabel={TEMPLATE_FORM_LABELS.editSubmit}
					isLoading={state.isLoading}
					onCancel={handlers.handleCancel}
				/>
			</form>
		</div>
	);
};
