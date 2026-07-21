'use client';

import type { FC } from 'react';
import type { TeamType } from '@/entities/team';
import { FormActions } from '@/shared/ui/form-actions';
import { PageHeader } from '@/shared/ui/page-header';
import { PROJECT_FORM_LABELS } from '@/views/project-form/constants';
import { useCreateProjectForm } from '@/views/project-form/hooks/use-create-project-form';
import { ProjectFormFields } from '@/views/project-form/ui/project-form-fields';
import css from './index.module.css';

type CreateProjectViewProps = {
	teams: TeamType[];
};

export const CreateProjectView: FC<CreateProjectViewProps> = ({ teams }) => {
	const { form, handlers, state } = useCreateProjectForm();

	return (
		<div className={css.root}>
			<PageHeader
				title={PROJECT_FORM_LABELS.title}
				description={PROJECT_FORM_LABELS.description}
			/>

			<form
				className={css.form}
				onSubmit={form.onSubmit(handlers.handleSubmit)}
			>
				<ProjectFormFields form={form} teams={teams} />

				<FormActions
					submitLabel={PROJECT_FORM_LABELS.submit}
					isLoading={state.isLoading}
					onCancel={handlers.handleCancel}
				/>
			</form>
		</div>
	);
};
