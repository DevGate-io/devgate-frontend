import { Select } from '@mantine/core';
import type { FC } from 'react';
import { PROJECT_PIPELINES_LABELS } from '@/features/project-pipelines/constants';
import { getEntryKey } from '@/features/project-pipelines/lib/pipeline-runs';
import type { PipelineRunsEntryType } from '@/features/project-pipelines/types';

type PipelineRunSelectProps = {
	entries: PipelineRunsEntryType[];
	value: string | null;
	onChange: (key: string | null) => void;
};

const groupEntries = (entries: PipelineRunsEntryType[]) => {
	const groups = new Map<string, PipelineRunsEntryType[]>();

	for (const entry of entries) {
		const repoLabel = `${entry.host}/${entry.path}`;
		const group = groups.get(repoLabel) ?? [];

		group.push(entry);
		groups.set(repoLabel, group);
	}

	return [...groups.entries()].map(([group, groupEntriesValue]) => ({
		group,
		items: groupEntriesValue.map((entry) => ({
			value: getEntryKey(entry),
			label: `#${entry.run.runNumber} · ${entry.run.name}`,
		})),
	}));
};

export const PipelineRunSelect: FC<PipelineRunSelectProps> = ({
	entries,
	value,
	onChange,
}) => (
	<Select
		label={PROJECT_PIPELINES_LABELS.runSelectLabel}
		placeholder={PROJECT_PIPELINES_LABELS.runSelectPlaceholder}
		data={groupEntries(entries)}
		value={value}
		onChange={onChange}
		radius='md'
		size='sm'
		searchable
		allowDeselect={false}
	/>
);
