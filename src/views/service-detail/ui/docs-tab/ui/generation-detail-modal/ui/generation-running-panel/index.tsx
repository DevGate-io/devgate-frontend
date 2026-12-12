'use client';

import { Button, Group } from '@mantine/core';
import type { FC } from 'react';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import { GenerationProgress } from '@/views/service-detail/ui/docs-tab/ui/generation-progress';

type GenerationRunningPanelProps = {
	status: 'queued' | 'running';
	since: string;
	canCancel: boolean;
	isCancelling: boolean;
	onCancel: () => void;
};

export const GenerationRunningPanel: FC<GenerationRunningPanelProps> = ({
	status,
	since,
	canCancel,
	isCancelling,
	onCancel,
}) => {
	return (
		<Group justify='space-between'>
			<GenerationProgress status={status} since={since} />
			{canCancel && (
				<Button
					variant='light'
					color='red'
					loading={isCancelling}
					onClick={onCancel}
				>
					{README_DOCS_LABELS.cancelGeneration}
				</Button>
			)}
		</Group>
	);
};
