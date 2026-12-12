'use client';

import { Button, Group } from '@mantine/core';
import type { FC } from 'react';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import css from '../../index.module.css';

type GenerationActionsProps = {
	commitUrl: string | null;
	canRetry: boolean;
	isRetrying: boolean;
	onRetry: () => void;
	onClose: () => void;
};

export const GenerationActions: FC<GenerationActionsProps> = ({
	commitUrl,
	canRetry,
	isRetrying,
	onRetry,
	onClose,
}) => {
	return (
		<Group justify='flex-end'>
			{commitUrl && (
				<a
					className={css.commitLink}
					href={commitUrl}
					target='_blank'
					rel='noopener noreferrer'
				>
					{README_DOCS_LABELS.openCommit} ↗
				</a>
			)}
			{canRetry && (
				<Button variant='light' loading={isRetrying} onClick={onRetry}>
					{README_DOCS_LABELS.retry}
				</Button>
			)}
			<Button variant='default' onClick={onClose}>
				{README_DOCS_LABELS.close}
			</Button>
		</Group>
	);
};
