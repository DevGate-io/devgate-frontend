import { Select } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import { TEAM_DEPARTMENT_LABELS } from '@/entities/team';
import { BaseFormFields } from '@/shared/ui/base-form-fields';
import { TEAM_FORM_LABELS } from '@/views/team-form/constants';
import { useTeamDepartmentOptions } from '@/views/team-form/hooks/use-team-department-options';
import type { TeamFormStateType } from '@/views/team-form/types';

type TeamFormFieldsProps = {
	form: UseFormReturnType<TeamFormStateType>;
};

export const TeamFormFields: FC<TeamFormFieldsProps> = ({ form }) => {
	const { options, description } = useTeamDepartmentOptions();

	return (
		<>
			<BaseFormFields form={form} labels={TEAM_FORM_LABELS} />
			<Select
				key={form.key('departmentId')}
				{...form.getInputProps('departmentId')}
				label={TEAM_DEPARTMENT_LABELS.label}
				placeholder={TEAM_FORM_LABELS.department.placeholder}
				description={description}
				nothingFoundMessage={TEAM_FORM_LABELS.department.noMatch}
				data={options}
				disabled={options.length === 0}
				allowDeselect={false}
				searchable
				required
			/>
		</>
	);
};
