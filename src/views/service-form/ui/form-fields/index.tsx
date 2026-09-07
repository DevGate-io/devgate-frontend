import { MultiSelect, Select, TagsInput, TextInput } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import type { ProjectType } from '@/entities/project';
import type { TeamType } from '@/entities/team';
import { BaseFormFields } from '@/shared/ui/base-form-fields';
import {
	ENVIRONMENT_OPTIONS,
	LANGUAGE_OPTIONS,
	SERVICE_FORM_LABELS,
} from '@/views/service-form/constants';
import type { ServiceFormStateType } from '@/views/service-form/types';
import { FormSection } from '@/views/service-form/ui/form-section';
import css from './index.module.css';

type ServiceFormFieldsProps = {
	form: UseFormReturnType<ServiceFormStateType>;
	teams: TeamType[];
	projects: ProjectType[];
};

export const ServiceFormFields: FC<ServiceFormFieldsProps> = ({
	form,
	teams,
	projects,
}) => {
	const teamOptions = teams.map((team) => ({
		value: team.id,
		label: team.name,
	}));
	const projectOptions = projects.map((project) => ({
		value: project.id,
		label: project.name,
	}));

	return (
		<>
			<FormSection title={SERVICE_FORM_LABELS.identificationTitle}>
				<BaseFormFields
					form={form}
					labels={SERVICE_FORM_LABELS}
					descriptionClassName={css.fullWidth}
				/>
			</FormSection>

			<FormSection title={SERVICE_FORM_LABELS.ownershipTitle}>
				<Select
					{...form.getInputProps('ownerTeamId')}
					label={SERVICE_FORM_LABELS.ownerTeam.label}
					placeholder={SERVICE_FORM_LABELS.ownerTeam.placeholder}
					data={teamOptions}
					searchable
					required
				/>
				<Select
					{...form.getInputProps('projectId')}
					label={SERVICE_FORM_LABELS.project.label}
					placeholder={SERVICE_FORM_LABELS.project.placeholder}
					data={projectOptions}
					searchable
					required
				/>
				<Select
					{...form.getInputProps('language')}
					label={SERVICE_FORM_LABELS.language.label}
					placeholder={SERVICE_FORM_LABELS.language.placeholder}
					data={LANGUAGE_OPTIONS}
					clearable
					searchable
				/>
			</FormSection>

			<FormSection title={SERVICE_FORM_LABELS.linksTitle}>
				<TextInput
					{...form.getInputProps('repoUrl')}
					label={SERVICE_FORM_LABELS.repoUrl.label}
					placeholder={SERVICE_FORM_LABELS.repoUrl.placeholder}
					type='url'
				/>
				<TextInput
					{...form.getInputProps('pipelineUrl')}
					label={SERVICE_FORM_LABELS.pipelineUrl.label}
					placeholder={SERVICE_FORM_LABELS.pipelineUrl.placeholder}
					type='url'
				/>
				<TextInput
					{...form.getInputProps('docsUrl')}
					label={SERVICE_FORM_LABELS.docsUrl.label}
					placeholder={SERVICE_FORM_LABELS.docsUrl.placeholder}
					type='url'
				/>
			</FormSection>

			<FormSection title={SERVICE_FORM_LABELS.metadataTitle}>
				<TagsInput
					{...form.getInputProps('tags')}
					label={SERVICE_FORM_LABELS.tags.label}
					placeholder={SERVICE_FORM_LABELS.tags.placeholder}
					className={css.fullWidth}
				/>
				<MultiSelect
					{...form.getInputProps('environmentNames')}
					label={SERVICE_FORM_LABELS.environments.label}
					placeholder={SERVICE_FORM_LABELS.environments.placeholder}
					data={ENVIRONMENT_OPTIONS}
					className={css.fullWidth}
				/>
			</FormSection>
		</>
	);
};
