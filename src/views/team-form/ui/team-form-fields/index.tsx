import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import { BaseFormFields } from '@/shared/ui/base-form-fields';
import { TEAM_FORM_LABELS } from '@/views/team-form/constants';
import type { TeamFormStateType } from '@/views/team-form/types';

type TeamFormFieldsProps = {
	form: UseFormReturnType<TeamFormStateType>;
};

export const TeamFormFields: FC<TeamFormFieldsProps> = ({ form }) => {
	return <BaseFormFields form={form} labels={TEAM_FORM_LABELS} />;
};
