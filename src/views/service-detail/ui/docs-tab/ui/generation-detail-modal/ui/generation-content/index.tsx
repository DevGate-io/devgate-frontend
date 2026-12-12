'use client';

import { Tabs } from '@mantine/core';
import type { FC } from 'react';
import type { ReadmeGenerationType } from '@/entities/readme';
import { DiffView } from '@/shared/ui/diff-view';
import { MarkdownContent } from '@/shared/ui/markdown-content';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import css from '../../index.module.css';

type GenerationContentProps = {
	generation: ReadmeGenerationType;
};

export const GenerationContent: FC<GenerationContentProps> = ({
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
