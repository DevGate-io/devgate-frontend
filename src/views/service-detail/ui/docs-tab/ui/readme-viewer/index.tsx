'use client';

import { Badge, Group } from '@mantine/core';
import type { FC } from 'react';
import type { CurrentReadmeType, ReadmeSettingsType } from '@/entities/readme';
import { formatDate } from '@/shared/lib/format-date';
import { EmptyState } from '@/shared/ui/empty-state';
import { MarkdownContent } from '@/shared/ui/markdown-content';
import {
	README_COMMIT_STATUS_LABEL,
	README_DOCS_LABELS,
} from '@/views/service-detail/ui/docs-tab/constants';
import css from './index.module.css';

type ReadmeViewerProps = {
	current: CurrentReadmeType | null;
	settings: ReadmeSettingsType;
	docsUrl?: string;
};

export const ReadmeViewer: FC<ReadmeViewerProps> = ({
	current,
	settings,
	docsUrl,
}) => {
	if (!current) {
		return (
			<EmptyState
				title={README_DOCS_LABELS.noReadmeTitle}
				description={README_DOCS_LABELS.noReadmeDescription}
				actions={
					docsUrl ? (
						<a
							className={css.externalLink}
							href={docsUrl}
							target='_blank'
							rel='noopener noreferrer'
						>
							{README_DOCS_LABELS.openDocs} ↗
						</a>
					) : undefined
				}
			/>
		);
	}

	return (
		<article className={css.root}>
			<header className={css.head}>
				<div>
					<h2 className={css.title}>{README_DOCS_LABELS.title}</h2>
					<p className={css.description}>{README_DOCS_LABELS.description}</p>
				</div>
				<Group gap={8}>
					<Badge variant='light' color='lavender' radius='sm'>
						{README_COMMIT_STATUS_LABEL[current.commitStatus]}
					</Badge>
					{current.commitUrl && (
						<a
							className={css.externalLink}
							href={current.commitUrl}
							target='_blank'
							rel='noopener noreferrer'
						>
							{README_DOCS_LABELS.openCommit} ↗
						</a>
					)}
				</Group>
			</header>

			<dl className={css.meta}>
				<div className={css.metaItem}>
					<dt>{README_DOCS_LABELS.branch}</dt>
					<dd>{settings.branch}</dd>
				</div>
				<div className={css.metaItem}>
					<dt>{README_DOCS_LABELS.path}</dt>
					<dd>{settings.outputPath}</dd>
				</div>
				<div className={css.metaItem}>
					<dt>{README_DOCS_LABELS.version}</dt>
					<dd>v{current.version}</dd>
				</div>
				<div className={css.metaItem}>
					<dt>{README_DOCS_LABELS.updated}</dt>
					<dd>
						<time dateTime={current.updatedAt}>
							{formatDate(current.updatedAt)}
						</time>
					</dd>
				</div>
			</dl>

			<div className={css.markdown}>
				<MarkdownContent content={current.content} />
			</div>
		</article>
	);
};
