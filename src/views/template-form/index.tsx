'use client';

import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { FormActions } from '@/shared/ui/form-actions';
import { PageHeader } from '@/shared/ui/page-header';
import { TEMPLATE_FORM_LABELS } from '@/views/template-form/constants';
import { useCreateTemplateForm } from '@/views/template-form/hooks/use-create-template-form';
import { TemplateFormFields } from '@/views/template-form/ui/template-form-fields';
import css from './index.module.css';

type CreateTemplateViewProps = {
	integrations: IntegrationType[];
};

export const CreateTemplateView: FC<CreateTemplateViewProps> = ({
	integrations,
}) => {
	const { form, handlers, state } = useCreateTemplateForm();

	return (
		<div className={css.root}>
			<PageHeader
				title={TEMPLATE_FORM_LABELS.title}
				description={TEMPLATE_FORM_LABELS.description}
			/>

			<form
				className={css.form}
				onSubmit={form.onSubmit(handlers.handleSubmit)}
			>
				<TemplateFormFields form={form} integrations={integrations} />

				<FormActions
					submitLabel={TEMPLATE_FORM_LABELS.submit}
					isLoading={state.isLoading}
					onCancel={handlers.handleCancel}
				/>
			</form>
		</div>
	);
};
