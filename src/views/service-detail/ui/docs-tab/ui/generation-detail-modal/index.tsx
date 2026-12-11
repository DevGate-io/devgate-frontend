'use client';

import {
	Badge,
	Button,
	Group,
	Loader,
	Modal,
	Tabs,
	Textarea,
} from '@mantine/core';
import type { FC } from 'react';
import { useEffect, useRef, useState } from 'react';
import type { ReadmeGenerationType } from '@/entities/readme';
import { formatDate } from '@/shared/lib/format-date';
import { DiffView } from '@/shared/ui/diff-view';
import { ErrorState } from '@/shared/ui/error-state';
import { MarkdownContent } from '@/shared/ui/markdown-content';
import {
	README_COMMIT_STATUS_LABEL,
	README_DOCS_LABELS,
	README_REVIEW_STATUS_COLOR,
	README_REVIEW_STATUS_LABEL,
	README_SKIP_REASON_LABEL,
	README_STATUS_COLOR,
	README_STATUS_LABEL,
	README_TRIGGER_LABEL,
} from '@/views/service-detail/ui/docs-tab/constants';
import {
	README_ACTIVE_STATUSES,
	useReadmeGeneration,
	useReadmeGenerationActions,
} from '@/views/service-detail/ui/docs-tab/hooks/use-readme-generation';
import { useReadmeGenerationEvents } from '@/views/service-detail/ui/docs-tab/hooks/use-readme-generation-events';
import { GenerationLog } from '@/views/service-detail/ui/docs-tab/ui/generation-log';
import { GenerationProgress } from '@/views/service-detail/ui/docs-tab/ui/generation-progress';
import css from './index.module.css';

type GenerationDetailModalProps = {
	serviceId: string;
	generationId: string | null;
	userId?: string;
	isAdmin: boolean;
	isReviewer: boolean;
	onClose: () => void;
};

const GenerationContent: FC<{ generation: ReadmeGenerationType }> = ({
	generation,
}) => {
	return (
		<Tabs defaultValue='diff'>
			<Tabs.List>
				<Tabs.Tab value='diff'>{README_DOCS_LABELS.diffTab}</Tabs.Tab>
				<Tabs.Tab value='content'>{README_DOCS_LABELS.contentTab}</Tabs.Tab>
			</Tabs.List>
			<Tabs.Panel value='diff' pt='sm'>
				{generation.diff ? (
					<DiffView diff={generation.diff} />
				) : (
					<p className={css.empty}>{README_DOCS_LABELS.noDiff}</p>
				)}
			</Tabs.Panel>
			<Tabs.Panel value='content' pt='sm'>
				{generation.content ? (
					<div className={css.content}>
						<MarkdownContent content={generation.content} />
					</div>
				) : (
					<p className={css.empty}>{README_DOCS_LABELS.noContent}</p>
				)}
			</Tabs.Panel>
		</Tabs>
	);
};

export const GenerationDetailModal: FC<GenerationDetailModalProps> = ({
	serviceId,
	generationId,
	isAdmin,
	isReviewer,
	userId,
	onClose,
}) => {
	const query = useReadmeGeneration(generationId);
	const actions = useReadmeGenerationActions({
		serviceId,
		onRetried: onClose,
	});
	const generation = query.data;
	const isActive =
		generation?.status === 'queued' || generation?.status === 'running';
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

	useEffect(() => {
		const previous = previousStatus.current;
		const current = generation?.status;
		if (
			previous !== undefined &&
			README_ACTIVE_STATUSES.has(previous) &&
			current !== undefined &&
			!README_ACTIVE_STATUSES.has(current)
		) {
			const timer = window.setTimeout(() => {
				void eventsQuery.refetch();
			}, 1500);
			previousStatus.current = current;
			return () => window.clearTimeout(timer);
		}
		previousStatus.current = current;
	}, [generation?.status, eventsQuery]);

	const canReview =
		isReviewer &&
		generation !== undefined &&
		generation.reviewStatus !== 'superseded' &&
		generation.commitStatus !== 'committed' &&
		generation.commitStatus !== 'pending' &&
		generation.content !== null &&
		(generation.status === 'succeeded' ||
			(generation.status === 'failed' && generation.commitStatus === 'failed'));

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

	return (
		<Modal
			opened={generationId !== null}
			onClose={onClose}
			title={README_DOCS_LABELS.generationTitle}
			size='xl'
		>
			{query.isLoading && <Loader color='lavender' />}
			{query.isError && <ErrorState onRetry={() => void query.refetch()} />}
			{generation && (
				<div className={css.root}>
					<Group gap={8}>
						<Badge
							variant='light'
							color={README_STATUS_COLOR[generation.status]}
							radius='sm'
						>
							{README_STATUS_LABEL[generation.status]}
						</Badge>
						{generation.reviewStatus !== 'none' && (
							<Badge
								variant='light'
								color={README_REVIEW_STATUS_COLOR[generation.reviewStatus]}
								radius='sm'
							>
								{README_REVIEW_STATUS_LABEL[generation.reviewStatus]}
							</Badge>
						)}
						<Badge variant='light' color='gray' radius='sm'>
							{README_COMMIT_STATUS_LABEL[generation.commitStatus]}
						</Badge>
						<span className={css.metaText}>v{generation.version}</span>
						<span className={css.metaText}>
							{README_TRIGGER_LABEL[generation.trigger] ?? generation.trigger}
						</span>
						<time className={css.metaText} dateTime={generation.createdAt}>
							{formatDate(generation.createdAt)}
						</time>
					</Group>

					{generation.error && <p className={css.error}>{generation.error}</p>}
					{generation.skipReason && (
						<p className={css.skip}>
							{README_SKIP_REASON_LABEL[generation.skipReason] ??
								generation.skipReason}
						</p>
					)}
					{generation.reviewStatus === 'superseded' && (
						<p className={css.skip}>{README_DOCS_LABELS.reviewSuperseded}</p>
					)}
					{generation.reviewComment && (
						<p className={css.reviewComment}>
							<strong>{README_DOCS_LABELS.reviewComment}:</strong>{' '}
							{generation.reviewComment}
						</p>
					)}
					{generation.reviewedBy && (
						<p className={css.metaText}>
							{README_DOCS_LABELS.reviewedBy}: {generation.reviewedBy}
							{generation.reviewedAt &&
								` · ${formatDate(generation.reviewedAt)}`}
						</p>
					)}

					<GenerationLog
						events={eventsQuery.data ?? []}
						isActive={isActive}
						since={generation.startedAt ?? generation.createdAt}
						isLoading={eventsQuery.isLoading}
						isError={eventsQuery.isError}
						onRetry={() => void eventsQuery.refetch()}
					/>

					{generation.status === 'queued' || generation.status === 'running' ? (
						<Group justify='space-between'>
							<GenerationProgress
								status={generation.status}
								since={generation.startedAt ?? generation.createdAt}
							/>
							{(isAdmin || (userId && userId === generation.createdBy)) && (
								<Button
									variant='light'
									color='red'
									loading={actions.isCancelling}
									onClick={() => actions.cancel(generation.id)}
								>
									{README_DOCS_LABELS.cancelGeneration}
								</Button>
							)}
						</Group>
					) : editing ? (
						<div className={css.editor}>
							<Textarea
								value={draft}
								onChange={(event) => setDraft(event.currentTarget.value)}
								minRows={18}
								autosize
								maxRows={30}
								label={README_DOCS_LABELS.contentTab}
								styles={{ input: { fontFamily: 'monospace' } }}
							/>
							<Group justify='flex-end'>
								<Button
									variant='default'
									onClick={() => {
										setDraft(generation.content ?? '');
										setEditing(false);
									}}
								>
									{README_DOCS_LABELS.cancelEdit}
								</Button>
								<Button
									loading={actions.isEditing}
									onClick={() => void handleSave()}
								>
									{README_DOCS_LABELS.saveContent}
								</Button>
							</Group>
						</div>
					) : (
						<GenerationContent generation={generation} />
					)}

					{canReview && !editing && (
						<div className={css.reviewPanel}>
							<h3 className={css.reviewTitle}>
								{README_DOCS_LABELS.reviewTitle}
							</h3>
							<p className={css.reviewHint}>
								{generation.commitStatus === 'failed'
									? README_DOCS_LABELS.reviewCommitFailedNotice
									: README_DOCS_LABELS.reviewPendingNotice}
							</p>
							<Textarea
								label={README_DOCS_LABELS.reviewComment}
								placeholder={README_DOCS_LABELS.reviewCommentPlaceholder}
								value={comment}
								onChange={(event) => setComment(event.currentTarget.value)}
								minRows={2}
							/>
							<Group justify='flex-end'>
								<Button
									variant='light'
									onClick={() => {
										setDraft(generation.content ?? '');
										setEditing(true);
									}}
								>
									{README_DOCS_LABELS.editContent}
								</Button>
								<Button
									variant='light'
									color='red'
									loading={actions.isRejecting}
									onClick={handleReject}
								>
									{README_DOCS_LABELS.reject}
								</Button>
								<Button loading={actions.isApproving} onClick={handleApprove}>
									{generation.commitStatus === 'failed'
										? README_DOCS_LABELS.retryCommit
										: README_DOCS_LABELS.approveAndCommit}
								</Button>
							</Group>
						</div>
					)}

					{generation.reviewStatus === 'pending' && !canReview && (
						<p className={css.reviewNotice}>
							{README_DOCS_LABELS.reviewPendingNotice}
						</p>
					)}

					<Group justify='flex-end'>
						{generation.commitUrl && (
							<a
								className={css.commitLink}
								href={generation.commitUrl}
								target='_blank'
								rel='noopener noreferrer'
							>
								{README_DOCS_LABELS.openCommit} ↗
							</a>
						)}
						{isAdmin &&
							(generation.status === 'failed' ||
								generation.status === 'skipped') && (
								<Button
									variant='light'
									loading={actions.isRetrying}
									onClick={() =>
										void actions.retry(generation.id).catch(() => undefined)
									}
								>
									{README_DOCS_LABELS.retry}
								</Button>
							)}
						<Button variant='default' onClick={onClose}>
							{README_DOCS_LABELS.close}
						</Button>
					</Group>
				</div>
			)}
		</Modal>
	);
};
