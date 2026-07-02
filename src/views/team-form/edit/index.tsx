'use client';

import type { FC } from 'react';
import type { TeamType } from '@/entities/team';
import { PageHeader } from '@/shared/ui/page-header';
import { TEAM_FORM_LABELS } from '@/views/team-form/constants';
import { useUpdateTeamForm } from '@/views/team-form/hooks/use-update-team-form';
import css from '@/views/team-form/index.module.css';
import { FormActions } from '@/views/team-form/ui/form-actions';
import { TeamFormFields } from '@/views/team-form/ui/team-form-fields';

type EditTeamViewProps = {
	team: TeamType;
};

export const EditTeamView: FC<EditTeamViewProps> = ({ team }) => {
	const { form, handlers, state } = useUpdateTeamForm(team);

	return (
		<div className={css.root}>
			<PageHeader
				title={`${TEAM_FORM_LABELS.editTitle}: ${team.name}`}
				description={TEAM_FORM_LABELS.editDescription}
			/>

			<form
				className={css.form}
				onSubmit={form.onSubmit(handlers.handleSubmit)}
			>
				<TeamFormFields form={form} />

				<FormActions
					submitLabel={TEAM_FORM_LABELS.editSubmit}
					isLoading={state.isLoading}
					onCancel={handlers.handleCancel}
				/>
			</form>
		</div>
	);
};
