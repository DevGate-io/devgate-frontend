import { Textarea, TextInput } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import { TEAM_FORM_LABELS } from '@/views/team-form/constants';
import type { TeamFormStateType } from '@/views/team-form/types';

type TeamFormFieldsProps = {
	form: UseFormReturnType<TeamFormStateType>;
};

export const TeamFormFields: FC<TeamFormFieldsProps> = ({ form }) => {
	return (
		<>
			<TextInput
				{...form.getInputProps('name')}
				label={TEAM_FORM_LABELS.nameLabel}
				placeholder={TEAM_FORM_LABELS.namePlaceholder}
				required
			/>
			<TextInput
				{...form.getInputProps('slug')}
				label={TEAM_FORM_LABELS.slugLabel}
				placeholder={TEAM_FORM_LABELS.slugPlaceholder}
				description={TEAM_FORM_LABELS.slugDescription}
				required
			/>
			<Textarea
				{...form.getInputProps('description')}
				label={TEAM_FORM_LABELS.descriptionLabel}
				placeholder={TEAM_FORM_LABELS.descriptionPlaceholder}
				autosize
				minRows={2}
				maxRows={4}
			/>
		</>
	);
};
