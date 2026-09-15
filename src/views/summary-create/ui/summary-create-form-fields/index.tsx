import { Select, TextInput } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { FC } from 'react';
import type { ProjectType } from '@/entities/project';
import type { ServiceType } from '@/entities/service';
import { SummaryTargetType } from '@/entities/summary';
import { SUMMARY_TARGET_TYPE_LABEL } from '@/entities/summary/labels';
import type { TeamType } from '@/entities/team';
import { SUMMARY_CREATE_LABELS } from '@/views/summary-create/constants';
import { SUMMARY_TARGET_TYPE_OPTIONS } from '@/views/summary-create/models/summary-create-form.constants';
import type { SummaryCreateFormStateType } from '@/views/summary-create/types';

type SummaryCreateFormFieldsProps = {
	form: UseFormReturnType<SummaryCreateFormStateType>;
	services: ServiceType[];
	teams: TeamType[];
	projects: ProjectType[];
};

export const SummaryCreateFormFields: FC<SummaryCreateFormFieldsProps> = ({
	form,
	services,
	teams,
	projects,
}) => {
	const targetType = form.values.targetType;

	const targetOptions = (() => {
		if (targetType === SummaryTargetType.SERVICE) {
			return services.map((s) => ({ value: s.id, label: s.name }));
		}
		if (targetType === SummaryTargetType.TEAM) {
			return teams.map((t) => ({ value: t.id, label: t.name }));
		}
		if (targetType === SummaryTargetType.PROJECT) {
			return projects.map((p) => ({ value: p.id, label: p.name }));
		}
		return [];
	})();

	return (
		<>
			<Select
				{...form.getInputProps('targetType')}
				label={SUMMARY_CREATE_LABELS.targetType.label}
				placeholder={SUMMARY_CREATE_LABELS.targetType.placeholder}
				description={SUMMARY_CREATE_LABELS.targetType.description}
				data={SUMMARY_TARGET_TYPE_OPTIONS}
				searchable
				required
				clearable
			/>

			{targetType === SummaryTargetType.PLATFORM ? (
				<TextInput
					label={SUMMARY_CREATE_LABELS.target.label}
					value={SUMMARY_TARGET_TYPE_LABEL[SummaryTargetType.PLATFORM]}
					readOnly
				/>
			) : (
				<Select
					{...form.getInputProps('targetId')}
					label={SUMMARY_CREATE_LABELS.target.label}
					placeholder={SUMMARY_CREATE_LABELS.target.placeholder}
					data={targetOptions}
					searchable
					required
				/>
			)}

			<TextInput
				{...form.getInputProps('periodStart')}
				label={SUMMARY_CREATE_LABELS.periodStart.label}
				placeholder={SUMMARY_CREATE_LABELS.periodStart.placeholder}
				type='date'
			/>

			<TextInput
				{...form.getInputProps('periodEnd')}
				label={SUMMARY_CREATE_LABELS.periodEnd.label}
				placeholder={SUMMARY_CREATE_LABELS.periodEnd.placeholder}
				type='date'
			/>
		</>
	);
};
