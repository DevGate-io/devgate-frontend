import { Select, Textarea, TextInput } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import type { TeamType } from '@/entities/team';
import { PROJECT_FORM_LABELS } from '@/views/project-form/constants';
import type { ProjectFormStateType } from '@/views/project-form/types';

type ProjectFormFieldsProps = {
	form: UseFormReturnType<ProjectFormStateType>;
	teams: TeamType[];
};

export const ProjectFormFields: FC<ProjectFormFieldsProps> = ({
	form,
	teams,
}) => {
	const teamOptions = teams.map((team) => ({
		value: team.id,
		label: team.name,
	}));

	return (
		<>
			<TextInput
				{...form.getInputProps('name')}
				label={PROJECT_FORM_LABELS.nameLabel}
				placeholder={PROJECT_FORM_LABELS.namePlaceholder}
				required
			/>
			<TextInput
				{...form.getInputProps('slug')}
				label={PROJECT_FORM_LABELS.slugLabel}
				placeholder={PROJECT_FORM_LABELS.slugPlaceholder}
				description={PROJECT_FORM_LABELS.slugDescription}
				required
			/>
			<Textarea
				{...form.getInputProps('description')}
				label={PROJECT_FORM_LABELS.descriptionLabel}
				placeholder={PROJECT_FORM_LABELS.descriptionPlaceholder}
				autosize
				minRows={2}
				maxRows={4}
			/>
			<Select
				{...form.getInputProps('teamId')}
				label={PROJECT_FORM_LABELS.teamLabel}
				placeholder={PROJECT_FORM_LABELS.teamPlaceholder}
				data={teamOptions}
				searchable
				required
			/>
		</>
	);
};
