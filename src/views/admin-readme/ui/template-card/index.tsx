'use client';

import { Badge, Button, Group } from '@mantine/core';
import type { FC } from 'react';
import type { ReadmeTemplateType } from '@/entities/readme';
import { formatDate } from '@/shared/lib/format-date';
import { ADMIN_README_LABELS } from '@/views/admin-readme/constants';
import css from './index.module.css';

type TemplateCardProps = {
	template: ReadmeTemplateType;
	onEdit: (template: ReadmeTemplateType) => void;
	onDelete: (template: ReadmeTemplateType) => void;
};

export const TemplateCard: FC<TemplateCardProps> = ({
	template,
	onEdit,
	onDelete,
}) => {
	return (
		<article className={css.root}>
			<header className={css.head}>
				<h3 className={css.name}>{template.name}</h3>
				<Group gap={6}>
					{!template.isActive && (
						<Badge variant='light' color='red' radius='sm'>
							{ADMIN_README_LABELS.templates.inactiveBadge}
						</Badge>
					)}
					{template.isDefault && (
						<Badge variant='light' color='mint' radius='sm'>
							{ADMIN_README_LABELS.templates.defaultBadge}
						</Badge>
					)}
					<Badge variant='light' color='gray' radius='sm'>
						{template.language}
					</Badge>
				</Group>
			</header>

			{template.description && (
				<p className={css.description}>{template.description}</p>
			)}

			{template.requiredSections.length > 0 && (
				<dl className={css.meta}>
					<dt>{ADMIN_README_LABELS.templates.sections}</dt>
					<dd>{template.requiredSections.join(', ')}</dd>
				</dl>
			)}

			<footer className={css.footer}>
				<span className={css.updated}>
					{ADMIN_README_LABELS.templates.updated}{' '}
					<time dateTime={template.updatedAt}>
						{formatDate(template.updatedAt)}
					</time>
				</span>
				<Group gap={6}>
					<Button
						variant='subtle'
						size='compact-sm'
						onClick={() => onEdit(template)}
					>
						{ADMIN_README_LABELS.common.edit}
					</Button>
					<Button
						variant='subtle'
						color='red'
						size='compact-sm'
						onClick={() => onDelete(template)}
					>
						{ADMIN_README_LABELS.common.delete}
					</Button>
				</Group>
			</footer>
		</article>
	);
};
