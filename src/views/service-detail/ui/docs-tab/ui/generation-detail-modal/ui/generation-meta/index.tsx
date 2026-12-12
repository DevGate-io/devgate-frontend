'use client';

import { Badge, Group } from '@mantine/core';
import type { FC } from 'react';
import type { ReadmeGenerationType } from '@/entities/readme';
import { formatDate } from '@/shared/lib/format-date';
import {
	README_COMMIT_STATUS_LABEL,
	README_REVIEW_STATUS_COLOR,
	README_REVIEW_STATUS_LABEL,
	README_STATUS_COLOR,
	README_STATUS_LABEL,
	README_TRIGGER_LABEL,
} from '@/views/service-detail/ui/docs-tab/constants';
import css from '../../index.module.css';

type GenerationMetaProps = {
	generation: ReadmeGenerationType;
};

export const GenerationMeta: FC<GenerationMetaProps> = ({ generation }) => {
	return (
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
	);
};
