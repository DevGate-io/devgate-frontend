'use client';

import { useEffect, useState } from 'react';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';

type UseGenerationProgressParams = {
	status: 'queued' | 'running';
	since: string;
};

export const useGenerationProgress = ({
	status,
	since,
}: UseGenerationProgressParams) => {
	const [now, setNow] = useState(Date.now);

	useEffect(() => {
		const timer = window.setInterval(() => setNow(Date.now()), 1000);
		return () => window.clearInterval(timer);
	}, []);

	const seconds = Math.max(0, Math.floor((now - Date.parse(since)) / 1000));
	const queued = status === 'queued';

	return {
		queued,
		label: queued ? README_DOCS_LABELS.waiting : README_DOCS_LABELS.writing,
		clock: `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`,
		dateTime: `PT${seconds}S`,
	};
};
