'use client';

import { Group, Loader } from '@mantine/core';
import { useEffect, useState } from 'react';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';

type GenerationProgressProps = {
	status: 'queued' | 'running';
	since: string;
};

export const GenerationProgress = ({
	status,
	since,
}: GenerationProgressProps) => {
	const [now, setNow] = useState(Date.now);
	useEffect(() => {
		const timer = window.setInterval(() => setNow(Date.now()), 1000);
		return () => window.clearInterval(timer);
	}, []);
	const seconds = Math.max(0, Math.floor((now - Date.parse(since)) / 1000));
	const queued = status === 'queued';
	return (
		<Group gap='sm'>
			<Loader size='sm' type={queued ? 'dots' : 'oval'} aria-hidden='true' />
			<output>
				{queued ? README_DOCS_LABELS.waiting : README_DOCS_LABELS.writing}
			</output>
			<time dateTime={`PT${seconds}S`}>
				{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
			</time>
		</Group>
	);
};
