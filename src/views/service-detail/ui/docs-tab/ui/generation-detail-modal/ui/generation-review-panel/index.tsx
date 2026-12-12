'use client';

import { Button, Group, Textarea } from '@mantine/core';
import type { FC } from 'react';
import type { ReadmeGenerationType } from '@/entities/readme';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import css from '../../index.module.css';

type GenerationReviewPanelProps = {
	comment: string;
	commitStatus: ReadmeGenerationType['commitStatus'];
	onCommentChange: (value: string) => void;
	onStartEdit: () => void;
	onApprove: () => void;
	onReject: () => void;
	isApproving: boolean;
	isRejecting: boolean;
};

export const GenerationReviewPanel: FC<GenerationReviewPanelProps> = ({
	comment,
	commitStatus,
	onCommentChange,
	onStartEdit,
	onApprove,
	onReject,
	isApproving,
	isRejecting,
}) => {
	return (
		<div className={css.reviewPanel}>
			<h3 className={css.reviewTitle}>{README_DOCS_LABELS.reviewTitle}</h3>
			<p className={css.reviewHint}>
				{commitStatus === 'failed'
					? README_DOCS_LABELS.reviewCommitFailedNotice
					: README_DOCS_LABELS.reviewPendingNotice}
			</p>
			<Textarea
				label={README_DOCS_LABELS.reviewComment}
				placeholder={README_DOCS_LABELS.reviewCommentPlaceholder}
				value={comment}
				onChange={(event) => onCommentChange(event.currentTarget.value)}
				minRows={2}
			/>
			<Group justify='flex-end'>
				<Button variant='light' onClick={onStartEdit}>
					{README_DOCS_LABELS.editContent}
				</Button>
				<Button
					variant='light'
					color='red'
					loading={isRejecting}
					onClick={onReject}
				>
					{README_DOCS_LABELS.reject}
				</Button>
				<Button loading={isApproving} onClick={onApprove}>
					{commitStatus === 'failed'
						? README_DOCS_LABELS.retryCommit
						: README_DOCS_LABELS.approveAndCommit}
				</Button>
			</Group>
		</div>
	);
};
