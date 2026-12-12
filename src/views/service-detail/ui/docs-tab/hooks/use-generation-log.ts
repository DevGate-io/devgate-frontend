'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReadmeGenerationEventType } from '@/entities/readme';
import { formatDuration } from '@/shared/lib/format-duration';
import { formatTime } from '@/shared/lib/format-time';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import { formatGenerationEvent } from '@/views/service-detail/ui/docs-tab/ui/generation-log/format-event';

const STALE_AFTER_MS = 5 * 60 * 1000;

type UseGenerationLogParams = {
	events: ReadmeGenerationEventType[];
	isActive: boolean;
	since: string;
};

export const useGenerationLog = ({
	events,
	isActive,
	since,
}: UseGenerationLogParams) => {
	const listRef = useRef<HTMLOListElement>(null);
	const [now, setNow] = useState(Date.now);

	useEffect(() => {
		if (!isActive) {
			return;
		}

		const timer = window.setInterval(() => setNow(Date.now()), 1000);
		return () => window.clearInterval(timer);
	}, [isActive]);

	useEffect(() => {
		const list = listRef.current;

		if (list && events.length > 0) {
			list.scrollTop = list.scrollHeight;
		}
	}, [events.length]);

	const items = events.map((event) => ({
		id: event.id,
		dateTime: event.createdAt,
		time: formatTime(event.createdAt),
		level: event.level,
		message: formatGenerationEvent(event),
	}));

	const lastActivity = events.at(-1)?.createdAt ?? since;
	const lastActivityAt = Date.parse(lastActivity);
	const elapsed = now - lastActivityAt;
	const isStale =
		isActive && Number.isFinite(lastActivityAt) && elapsed > STALE_AFTER_MS;

	return {
		listRef,
		items,
		staleLabel: isStale ? formatDuration(elapsed) : null,
		activeHint: isActive ? README_DOCS_LABELS.journalActiveHint : null,
	};
};
