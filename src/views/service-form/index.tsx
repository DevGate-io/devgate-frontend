'use client';

import type { FC } from 'react';
import type { ProjectType } from '@/entities/project';
import type { TeamType } from '@/entities/team';
import { PageHeader } from '@/shared/ui/page-header';
import { SERVICE_FORM_LABELS } from '@/views/service-form/constants';
import { useCreateServiceForm } from '@/views/service-form/hooks/use-create-service-form';
import { FormActions } from '@/views/service-form/ui/form-actions';
import { ServiceFormFields } from '@/views/service-form/ui/form-fields';
import css from './index.module.css';

type CreateServiceViewProps = {
	teams: TeamType[];
	projects: ProjectType[];
};

export const CreateServiceView: FC<CreateServiceViewProps> = ({
	teams,
	projects,
}) => {
	const { form, handlers, state } = useCreateServiceForm();

	return (
		<div className={css.root}>
			<PageHeader
				title={SERVICE_FORM_LABELS.title}
				description={SERVICE_FORM_LABELS.description}
			/>

			<form
				className={css.form}
				onSubmit={form.onSubmit(handlers.handleSubmit)}
			>
				<ServiceFormFields form={form} teams={teams} projects={projects} />

				<FormActions
					submitLabel={SERVICE_FORM_LABELS.submit}
					isLoading={state.isLoading}
					onCancel={handlers.handleCancel}
				/>
			</form>
		</div>
	);
};
