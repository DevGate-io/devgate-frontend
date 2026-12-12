'use client';

import { Group, Loader } from '@mantine/core';
import type { FC } from 'react';
import { useGenerationProgress } from '@/views/service-detail/ui/docs-tab/hooks/use-generation-progress';

type GenerationProgressProps = {
	status: 'queued' | 'running';
	since: string;
};

export const GenerationProgress: FC<GenerationProgressProps> = ({
	status,
	since,
}) => {
	const { queued, label, clock, dateTime } = useGenerationProgress({
		status,
		since,
	});

	return (
		<Group gap='sm'>
			<Loader size='sm' type={queued ? 'dots' : 'oval'} aria-hidden='true' />
			<output>{label}</output>
			<time dateTime={dateTime}>{clock}</time>
		</Group>
	);
};
