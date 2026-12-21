'use client';

import { Button } from '@mantine/core';
import { useRouter } from 'next/navigation';
import type { FC } from 'react';
import type { TemplateType } from '@/entities/template';
import { pageConfig } from '@/shared/config/page.config';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { PageHeader } from '@/shared/ui/page-header';
import { TEMPLATES_LABELS } from '@/views/templates/constants';
import { TemplateCard } from '@/views/templates/ui/template-card';
import css from './index.module.css';

type TemplatesViewProps = {
	templates: TemplateType[];
};

export const TemplatesView: FC<TemplatesViewProps> = ({ templates }) => {
	const router = useRouter();

	return (
		<div className={css.root}>
			<PageHeader
				title={TEMPLATES_LABELS.title}
				description={TEMPLATES_LABELS.description}
				actions={
					<Button onClick={() => router.push(pageConfig.templates.newTemplate)}>
						{TEMPLATES_LABELS.createTemplate}
					</Button>
				}
			/>

			<ContentBuilder
				data={templates}
				emptyState={{
					title: TEMPLATES_LABELS.emptyTitle,
					description: TEMPLATES_LABELS.emptyDescription,
				}}
			>
				{(items) => (
					<ul className={css.grid}>
						{items.map((template) => (
							<li key={template.id}>
								<TemplateCard template={template} />
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</div>
	);
};
