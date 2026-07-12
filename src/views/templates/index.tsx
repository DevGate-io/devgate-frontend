import type { FC } from 'react';
import type { TemplateType } from '@/entities/template';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { PageHeader } from '@/shared/ui/page-header';
import { TEMPLATES_LABELS } from '@/views/templates/constants';
import { TemplateCard } from '@/views/templates/ui/template-card';
import css from './index.module.css';

type TemplatesViewProps = {
	templates: TemplateType[];
};

export const TemplatesView: FC<TemplatesViewProps> = ({ templates }) => {
	return (
		<div className={css.root}>
			<PageHeader
				title={TEMPLATES_LABELS.title}
				description={TEMPLATES_LABELS.description}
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
