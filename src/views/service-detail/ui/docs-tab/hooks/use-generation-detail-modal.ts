'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReadmeGenerationType } from '@/entities/readme';
import {
	README_ACTIVE_STATUSES,
	useReadmeGeneration,
	useReadmeGenerationActions,
} from '@/views/service-detail/ui/docs-tab/hooks/use-readme-generation';
import { useReadmeGenerationEvents } from '@/views/service-detail/ui/docs-tab/hooks/use-readme-generation-events';

type UseGenerationDetailModalParams = {
	serviceId: string;
	generationId: string | null;
	userId?: string;
	isAdmin: boolean;
	isReviewer: boolean;
	onClose: () => void;
};

export const useGenerationDetailModal = ({
	serviceId,
	generationId,
	userId,
	isAdmin,
	isReviewer,
	onClose,
}: UseGenerationDetailModalParams) => {
	const query = useReadmeGeneration(generationId);
	const actions = useReadmeGenerationActions({
		serviceId,
		onRetried: onClose,
	});
	const generation =
		query.data?.serviceId === serviceId ? query.data : undefined;
	const status = generation?.status;
	const activeStatus: 'queued' | 'running' | null =
		status === 'queued' || status === 'running' ? status : null;
	const isActive = activeStatus !== null;
	const eventsQuery = useReadmeGenerationEvents(generationId, isActive);
	const [comment, setComment] = useState('');
	const [editing, setEditing] = useState(false);
	const [draft, setDraft] = useState('');
	const initializedId = useRef<string | null>(null);
	const previousStatus = useRef<ReadmeGenerationType['status'] | undefined>(
		undefined,
	);

	useEffect(() => {
		if (generationId === null) {
			initializedId.current = null;
			return;
		}
		if (!generation || initializedId.current === generation.id) {
			return;
		}
		initializedId.current = generation.id;
		setDraft(generation.content ?? '');
		setComment(generation.reviewComment ?? '');
		setEditing(false);
	}, [generationId, generation]);

	const refetchEvents = eventsQuery.refetch;

	useEffect(() => {
		const previous = previousStatus.current;

		if (
			previous !== undefined &&
			README_ACTIVE_STATUSES.has(previous) &&
			status !== undefined &&
			!README_ACTIVE_STATUSES.has(status)
		) {
			const timer = window.setTimeout(() => {
				void refetchEvents();
			}, 1500);
			previousStatus.current = status;
			return () => window.clearTimeout(timer);
		}

		previousStatus.current = status;
	}, [status, refetchEvents]);

	const canReview =
		isReviewer &&
		generation !== undefined &&
		generation.reviewStatus !== 'superseded' &&
		generation.commitStatus !== 'committed' &&
		generation.commitStatus !== 'pending' &&
		generation.content !== null &&
		(generation.status === 'succeeded' ||
			(generation.status === 'failed' && generation.commitStatus === 'failed'));

	const handleDraftChange = (value: string) => setDraft(value);

	const handleCommentChange = (value: string) => setComment(value);

	const handleStartEdit = () => {
		if (!generation) {
			return;
		}

		setDraft(generation.content ?? '');
		setEditing(true);
	};

	const handleCancelEdit = () => {
		setDraft(generation?.content ?? '');
		setEditing(false);
	};

	const handleSave = async () => {
		if (!generation) {
			return;
		}

		try {
			await actions.edit(generation.id, draft, comment || null);
			setEditing(false);
		} catch {
			// The mutation hook already shows an error notification.
		}
	};

	const handleApprove = () => {
		if (!generation) {
			return;
		}

		void actions.approve(generation.id, comment || null).catch(() => undefined);
	};

	const handleReject = () => {
		if (!generation) {
			return;
		}

		void actions.reject(generation.id, comment || null).catch(() => undefined);
	};

	const handleCancelGeneration = () => {
		if (!generation) {
			return;
		}

		actions.cancel(generation.id);
	};

	const handleRetry = () => {
		if (!generation) {
			return;
		}

		void actions.retry(generation.id).catch(() => undefined);
	};

	const canCancel =
		generation !== undefined &&
		(isAdmin || (userId !== undefined && userId === generation.createdBy));

	const canRetry =
		isAdmin &&
		generation !== undefined &&
		(generation.status === 'failed' || generation.status === 'skipped');

	return {
		state: {
			generation,
			comment,
			draft,
			editing,
			isActive,
			activeStatus,
			canReview,
			canCancel,
			canRetry,
			isLoading: query.isLoading,
			isError: query.isError || (query.data !== undefined && !generation),
			events: eventsQuery.data ?? [],
			isEventsLoading: eventsQuery.isLoading,
			isEventsError: eventsQuery.isError,
			isSaving: actions.isEditing,
			isApproving: actions.isApproving,
			isRejecting: actions.isRejecting,
			isCancelling: actions.isCancelling,
			isRetrying: actions.isRetrying,
		},
		handlers: {
			handleDraftChange,
			handleCommentChange,
			handleStartEdit,
			handleCancelEdit,
			handleSave,
			handleApprove,
			handleReject,
			handleCancelGeneration,
			handleRetry,
			refetchGeneration: () => void query.refetch(),
			refetchEvents: () => void refetchEvents(),
		},
	};
};
