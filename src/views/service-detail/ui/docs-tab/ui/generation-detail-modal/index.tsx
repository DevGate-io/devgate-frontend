'use client';

import { Loader, Modal } from '@mantine/core';
import type { FC } from 'react';
import { ErrorState } from '@/shared/ui/error-state';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import { useGenerationDetailModal } from '@/views/service-detail/ui/docs-tab/hooks/use-generation-detail-modal';
import { GenerationLog } from '@/views/service-detail/ui/docs-tab/ui/generation-log';
import css from './index.module.css';
import { GenerationActions } from './ui/generation-actions';
import { GenerationContent } from './ui/generation-content';
import { GenerationEditor } from './ui/generation-editor';
import { GenerationMeta } from './ui/generation-meta';
import { GenerationNotices } from './ui/generation-notices';
import { GenerationReviewPanel } from './ui/generation-review-panel';
import { GenerationRunningPanel } from './ui/generation-running-panel';

type GenerationDetailModalProps = {
	serviceId: string;
	generationId: string | null;
	userId?: string;
	isAdmin: boolean;
	isReviewer: boolean;
	onClose: () => void;
};

export const GenerationDetailModal: FC<GenerationDetailModalProps> = ({
	serviceId,
	generationId,
	isAdmin,
	isReviewer,
	userId,
	onClose,
}) => {
	const { state, handlers } = useGenerationDetailModal({
		serviceId,
		generationId,
		userId,
		isAdmin,
		isReviewer,
		onClose,
	});
	const { generation } = state;

	return (
		<Modal
			opened={generationId !== null}
			onClose={onClose}
			title={README_DOCS_LABELS.generationTitle}
			size='xl'
		>
			{state.isLoading && <Loader color='lavender' />}
			{state.isError && <ErrorState onRetry={handlers.refetchGeneration} />}
			{generation && (
				<div className={css.root}>
					<GenerationMeta generation={generation} />
					<GenerationNotices generation={generation} />

					<GenerationLog
						events={state.events}
						isActive={state.isActive}
						since={generation.startedAt ?? generation.createdAt}
						isLoading={state.isEventsLoading}
						isError={state.isEventsError}
						onRetry={handlers.refetchEvents}
					/>

					{state.activeStatus !== null ? (
						<GenerationRunningPanel
							status={state.activeStatus}
							since={generation.startedAt ?? generation.createdAt}
							canCancel={state.canCancel}
							isCancelling={state.isCancelling}
							onCancel={handlers.handleCancelGeneration}
						/>
					) : state.editing ? (
						<GenerationEditor
							value={state.draft}
							onChange={handlers.handleDraftChange}
							onCancel={handlers.handleCancelEdit}
							onSave={() => void handlers.handleSave()}
							isSaving={state.isSaving}
						/>
					) : (
						<GenerationContent generation={generation} />
					)}

					{state.canReview && !state.editing && (
						<GenerationReviewPanel
							comment={state.comment}
							commitStatus={generation.commitStatus}
							onCommentChange={handlers.handleCommentChange}
							onStartEdit={handlers.handleStartEdit}
							onApprove={handlers.handleApprove}
							onReject={handlers.handleReject}
							isApproving={state.isApproving}
							isRejecting={state.isRejecting}
						/>
					)}

					{generation.reviewStatus === 'pending' && !state.canReview && (
						<p className={css.reviewNotice}>
							{README_DOCS_LABELS.reviewPendingNotice}
						</p>
					)}

					<GenerationActions
						commitUrl={generation.commitUrl ?? null}
						canRetry={state.canRetry}
						isRetrying={state.isRetrying}
						onRetry={handlers.handleRetry}
						onClose={onClose}
					/>
				</div>
			)}
		</Modal>
	);
};
