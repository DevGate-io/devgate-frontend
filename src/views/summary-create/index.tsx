'use client';

import type { FC } from 'react';
import type { ProjectType } from '@/entities/project';
import type { ServiceType } from '@/entities/service';
import type { TeamType } from '@/entities/team';
import { FormActions } from '@/shared/ui/form-actions';
import { PageHeader } from '@/shared/ui/page-header';
import { SUMMARY_CREATE_LABELS } from '@/views/summary-create/constants';
import { useCreateSummaryForm } from '@/views/summary-create/hooks/use-create-summary-form';
import { SummaryCreateFormFields } from '@/views/summary-create/ui/summary-create-form-fields';
import css from './index.module.css';

type CreateSummaryViewProps = {
	services: ServiceType[];
	teams: TeamType[];
	projects: ProjectType[];
};

export const CreateSummaryView: FC<CreateSummaryViewProps> = ({
	services,
	teams,
	projects,
}) => {
	const { form, handlers, state } = useCreateSummaryForm();

	return (
		<div className={css.root}>
			<PageHeader
				title={SUMMARY_CREATE_LABELS.title}
				description={SUMMARY_CREATE_LABELS.description}
			/>

			<form
				className={css.form}
				onSubmit={form.onSubmit(handlers.handleSubmit)}
			>
				<SummaryCreateFormFields
					form={form}
					services={services}
					teams={teams}
					projects={projects}
				/>

				<FormActions
					submitLabel={SUMMARY_CREATE_LABELS.submit}
					isLoading={state.isLoading}
					onCancel={handlers.handleCancel}
				/>
			</form>
		</div>
	);
};
