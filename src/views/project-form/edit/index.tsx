'use client';

import type { FC } from 'react';
import type { ProjectType } from '@/entities/project';
import type { TeamType } from '@/entities/team';
import { FormActions } from '@/shared/ui/form-actions';
import { PageHeader } from '@/shared/ui/page-header';
import { PROJECT_FORM_LABELS } from '@/views/project-form/constants';
import { useUpdateProjectForm } from '@/views/project-form/hooks/use-update-project-form';
import css from '@/views/project-form/index.module.css';
import { ProjectFormFields } from '@/views/project-form/ui/project-form-fields';

type EditProjectViewProps = {
	project: ProjectType;
	teams: TeamType[];
};

export const EditProjectView: FC<EditProjectViewProps> = ({
	project,
	teams,
}) => {
	const { form, handlers, state } = useUpdateProjectForm(project);

	return (
		<div className={css.root}>
			<PageHeader
				title={`${PROJECT_FORM_LABELS.editTitle}: ${project.name}`}
				description={PROJECT_FORM_LABELS.editDescription}
			/>

			<form
				className={css.form}
				onSubmit={form.onSubmit(handlers.handleSubmit)}
			>
				<ProjectFormFields form={form} teams={teams} />

				<FormActions
					submitLabel={PROJECT_FORM_LABELS.editSubmit}
					isLoading={state.isLoading}
					onCancel={handlers.handleCancel}
				/>
			</form>
		</div>
	);
};
