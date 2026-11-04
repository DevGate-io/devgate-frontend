'use client';

import { Badge, Button, Group } from '@mantine/core';
import type { FC } from 'react';
import type { ReadmeProviderType } from '@/entities/readme';
import { README_PROVIDER_KIND_LABEL } from '@/entities/readme/labels';
import { ADMIN_README_LABELS } from '@/views/admin-readme/constants';
import css from './index.module.css';

type ProviderCardProps = {
	provider: ReadmeProviderType;
	onEdit: (provider: ReadmeProviderType) => void;
	onDelete: (provider: ReadmeProviderType) => void;
	onTest: (provider: ReadmeProviderType) => void;
};

export const ProviderCard: FC<ProviderCardProps> = ({
	provider,
	onEdit,
	onDelete,
	onTest,
}) => {
	return (
		<article className={css.root}>
			<header className={css.head}>
				<h3 className={css.name}>{provider.name}</h3>
				<Group gap={6}>
					{!provider.isActive && (
						<Badge variant='light' color='red' radius='sm'>
							{ADMIN_README_LABELS.providers.inactiveBadge}
						</Badge>
					)}
					{provider.isDefault && (
						<Badge variant='light' color='mint' radius='sm'>
							{ADMIN_README_LABELS.providers.defaultBadge}
						</Badge>
					)}
					<Badge variant='light' color='lavender' radius='sm'>
						{README_PROVIDER_KIND_LABEL[provider.kind]}
					</Badge>
				</Group>
			</header>

			<dl className={css.meta}>
				<div>
					<dt>Model</dt>
					<dd>{provider.model}</dd>
				</div>
				<div>
					<dt>Base URL</dt>
					<dd className={css.url}>{provider.baseUrl}</dd>
				</div>
				<div>
					<dt>API key</dt>
					<dd>
						{provider.hasApiKey
							? ADMIN_README_LABELS.providers.keyConfigured
							: ADMIN_README_LABELS.providers.keyMissing}
					</dd>
				</div>
			</dl>

			<footer className={css.footer}>
				<Button
					variant='light'
					size='compact-sm'
					onClick={() => onTest(provider)}
				>
					{ADMIN_README_LABELS.providers.test}
				</Button>
				<Group gap={6}>
					<Button
						variant='subtle'
						size='compact-sm'
						onClick={() => onEdit(provider)}
					>
						{ADMIN_README_LABELS.common.edit}
					</Button>
					<Button
						variant='subtle'
						color='red'
						size='compact-sm'
						onClick={() => onDelete(provider)}
					>
						{ADMIN_README_LABELS.common.delete}
					</Button>
				</Group>
			</footer>
		</article>
	);
};
