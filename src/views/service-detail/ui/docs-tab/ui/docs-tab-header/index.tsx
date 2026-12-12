'use client';

import { Badge, Button, Group } from '@mantine/core';
import { IconRefresh, IconSettings } from '@tabler/icons-react';
import type { FC } from 'react';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import css from '../../index.module.css';

type DocsTabHeaderProps = {
	enabled: boolean;
	isAdmin: boolean;
	isGenerateDisabled: boolean;
	pendingReviews: number;
	onOpenSettings: () => void;
	onOpenGenerate: () => void;
};

export const DocsTabHeader: FC<DocsTabHeaderProps> = ({
	enabled,
	isAdmin,
	isGenerateDisabled,
	pendingReviews,
	onOpenSettings,
	onOpenGenerate,
}) => {
	return (
		<header className={css.header}>
			<div>
				<h2 className={css.title}>{README_DOCS_LABELS.title}</h2>
				<p className={css.description}>{README_DOCS_LABELS.description}</p>
			</div>
			<Group gap={8}>
				<Badge variant='light' color={enabled ? 'mint' : 'gray'} radius='sm'>
					{enabled ? README_DOCS_LABELS.enabled : README_DOCS_LABELS.disabled}
				</Badge>
				{pendingReviews > 0 && (
					<Badge variant='light' color='yellow' radius='sm'>
						{README_DOCS_LABELS.reviewPendingCount}: {pendingReviews}
					</Badge>
				)}
				{isAdmin && (
					<Button
						variant='light'
						leftSection={<IconSettings size={16} />}
						onClick={onOpenSettings}
					>
						{README_DOCS_LABELS.configure}
					</Button>
				)}
				<Button
					leftSection={<IconRefresh size={16} />}
					disabled={isGenerateDisabled}
					onClick={onOpenGenerate}
				>
					{README_DOCS_LABELS.generate}
				</Button>
			</Group>
		</header>
	);
};
