import { Select } from '@mantine/core';
import type { FC } from 'react';
import { PROJECT_PIPELINES_LABELS } from '@/features/project-pipelines/constants';
import { usePipelineRunSelect } from '@/features/project-pipelines/hooks/use-pipeline-run-select';
import type { PipelineRunsEntryType } from '@/features/project-pipelines/types';

type PipelineRunSelectProps = {
	entries: PipelineRunsEntryType[];
	value: string | null;
	onChange: (key: string | null) => void;
};

export const PipelineRunSelect: FC<PipelineRunSelectProps> = ({
	entries,
	value,
	onChange,
}) => {
	const { options } = usePipelineRunSelect(entries);

	return (
		<Select
			label={PROJECT_PIPELINES_LABELS.runSelectLabel}
			placeholder={PROJECT_PIPELINES_LABELS.runSelectPlaceholder}
			data={options}
			value={value}
			onChange={onChange}
			radius='md'
			size='sm'
			searchable
			allowDeselect={false}
		/>
	);
};
