import { getEntryKey } from '@/features/project-pipelines/lib/pipeline-runs';
import type { PipelineRunsEntryType } from '@/features/project-pipelines/types';

const groupRunEntries = (entries: PipelineRunsEntryType[]) => {
	const groups = new Map<string, PipelineRunsEntryType[]>();

	for (const entry of entries) {
		const repoLabel = `${entry.host}/${entry.path}`;
		const group = groups.get(repoLabel) ?? [];

		group.push(entry);
		groups.set(repoLabel, group);
	}

	return [...groups.entries()].map(([group, groupEntries]) => ({
		group,
		items: groupEntries.map((entry) => ({
			value: getEntryKey(entry),
			label: `#${entry.run.runNumber} · ${entry.run.name}`,
		})),
	}));
};

export const usePipelineRunSelect = (entries: PipelineRunsEntryType[]) => ({
	options: groupRunEntries(entries),
});
