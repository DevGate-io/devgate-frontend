'use client';

import { PageHeader } from '@/shared/ui/page-header';
import { TEAM_FORM_LABELS } from '@/views/team-form/constants';
import { useCreateTeamForm } from '@/views/team-form/hooks/use-create-team-form';
import { FormActions } from '@/views/team-form/ui/form-actions';
import { TeamFormFields } from '@/views/team-form/ui/team-form-fields';
import css from './index.module.css';

export const CreateTeamView = () => {
	const { form, handlers, state } = useCreateTeamForm();

	return (
		<div className={css.root}>
			<PageHeader
				title={TEAM_FORM_LABELS.title}
				description={TEAM_FORM_LABELS.description}
			/>

			<form
				className={css.form}
				onSubmit={form.onSubmit(handlers.handleSubmit)}
			>
				<TeamFormFields form={form} />

				<FormActions
					submitLabel={TEAM_FORM_LABELS.submit}
					isLoading={state.isLoading}
					onCancel={handlers.handleCancel}
				/>
			</form>
		</div>
	);
};
