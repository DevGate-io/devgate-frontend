'use client';

import { Button, Select, Switch, Textarea, TextInput } from '@mantine/core';
import type { FC } from 'react';
import type { ProjectType } from '@/entities/project';
import type { TeamType } from '@/entities/team';
import type { TemplateType } from '@/entities/template';
import { PageHeader } from '@/shared/ui/page-header';
import { TEMPLATE_RUN_LABELS } from '@/views/template-run/constants';
import { useTemplateRunForm } from '@/views/template-run/hooks/use-template-run-form';
import { TemplateSummary } from '@/views/template-run/ui/template-summary';
import css from './index.module.css';

type TemplateRunViewProps = {
	template: TemplateType;
	teams: TeamType[];
	projects: ProjectType[];
};

export const TemplateRunView: FC<TemplateRunViewProps> = ({
	template,
	teams,
	projects,
}) => {
	const { form, handlers, state } = useTemplateRunForm(template);

	const teamOptions = teams.map((team) => ({
		value: team.id,
		label: team.name,
	}));
	const projectOptions = projects.map((project) => ({
		value: project.id,
		label: project.name,
	}));

	return (
		<div className={css.root}>
			<PageHeader
				title={TEMPLATE_RUN_LABELS.title}
				description={`${TEMPLATE_RUN_LABELS.descriptionPrefix} «${template.name}».`}
			/>

			<TemplateSummary template={template} />

			<form
				className={css.form}
				onSubmit={form.onSubmit(handlers.handleSubmit)}
			>
				<fieldset className={css.section}>
					<legend className={css.legend}>
						{TEMPLATE_RUN_LABELS.repoTitle}
					</legend>
					<div className={css.grid}>
						<TextInput
							{...form.getInputProps('newRepoName')}
							label={TEMPLATE_RUN_LABELS.newRepoName.label}
							placeholder={TEMPLATE_RUN_LABELS.newRepoName.placeholder}
							required
						/>
						<Switch
							{...form.getInputProps('private', { type: 'checkbox' })}
							label={TEMPLATE_RUN_LABELS.private.label}
							color='lavender'
						/>
						<Textarea
							{...form.getInputProps('description')}
							label={TEMPLATE_RUN_LABELS.repoDescription.label}
							placeholder={TEMPLATE_RUN_LABELS.repoDescription.placeholder}
							autosize
							minRows={2}
							maxRows={4}
							className={css.fullWidth}
						/>
					</div>
				</fieldset>

				<fieldset className={css.section}>
					<legend className={css.legend}>
						{TEMPLATE_RUN_LABELS.ownershipTitle}
					</legend>
					<div className={css.grid}>
						<Select
							{...form.getInputProps('ownerTeamId')}
							label={TEMPLATE_RUN_LABELS.ownerTeam.label}
							placeholder={TEMPLATE_RUN_LABELS.ownerTeam.placeholder}
							data={teamOptions}
							searchable
							required
						/>
						<Select
							{...form.getInputProps('projectId')}
							label={TEMPLATE_RUN_LABELS.project.label}
							placeholder={TEMPLATE_RUN_LABELS.project.placeholder}
							data={projectOptions}
							searchable
							required
						/>
					</div>
				</fieldset>

				<div className={css.actions}>
					<Button
						type='button'
						variant='subtle'
						onClick={handlers.handleCancel}
					>
						{TEMPLATE_RUN_LABELS.cancel}
					</Button>
					<Button type='submit' loading={state.isLoading} color='lavender'>
						{TEMPLATE_RUN_LABELS.submit}
					</Button>
				</div>
			</form>
		</div>
	);
};
