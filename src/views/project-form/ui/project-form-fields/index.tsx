import { Select } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import type { TeamType } from '@/entities/team';
import { BaseFormFields } from '@/shared/ui/base-form-fields';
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
			<BaseFormFields form={form} labels={PROJECT_FORM_LABELS} />
			<Select
				{...form.getInputProps('teamId')}
				label={PROJECT_FORM_LABELS.team.label}
				placeholder={PROJECT_FORM_LABELS.team.placeholder}
				data={teamOptions}
				searchable
				required
			/>
		</>
	);
};
