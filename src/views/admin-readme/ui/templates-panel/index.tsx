'use client';

import { Button } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import type { FC } from 'react';
import type { ReadmeTemplateType } from '@/entities/readme';
import { ConfirmDeleteModal } from '@/shared/ui/confirm-delete-modal';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { ADMIN_README_LABELS } from '@/views/admin-readme/constants';
import { useReadmeTemplatesPanel } from '@/views/admin-readme/hooks/use-readme-templates-panel';
import { TemplateCard } from '@/views/admin-readme/ui/template-card';
import { TemplateFormModal } from '@/views/admin-readme/ui/template-form-modal';
import css from './index.module.css';

type TemplatesPanelProps = {
	templates: ReadmeTemplateType[];
};

export const TemplatesPanel: FC<TemplatesPanelProps> = ({ templates }) => {
	const { state, handlers } = useReadmeTemplatesPanel();

	return (
		<section className={css.root}>
			<header className={css.header}>
				<div>
					<h2 className={css.title}>{ADMIN_README_LABELS.templates.title}</h2>
					<p className={css.description}>
						{ADMIN_README_LABELS.templates.description}
					</p>
				</div>
				<Button
					leftSection={<IconPlus size={16} />}
					onClick={handlers.handleOpenCreate}
				>
					{ADMIN_README_LABELS.templates.add}
				</Button>
			</header>

			<ContentBuilder
				data={templates}
				emptyState={{
					title: ADMIN_README_LABELS.templates.emptyTitle,
					description: ADMIN_README_LABELS.templates.emptyDescription,
				}}
			>
				{(items) => (
					<ul className={css.grid}>
						{items.map((template) => (
							<li key={template.id}>
								<TemplateCard
									template={template}
									onEdit={handlers.handleOpenEdit}
									onDelete={handlers.handleOpenDelete}
								/>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>

			{state.createOpen && (
				<TemplateFormModal
					opened={state.createOpen}
					loading={state.isCreating}
					onClose={handlers.handleCloseCreate}
					onSubmit={handlers.handleCreate}
				/>
			)}
			{state.editTemplate && (
				<TemplateFormModal
					key={state.editTemplate.id}
					opened
					template={state.editTemplate}
					loading={state.isUpdating}
					onClose={handlers.handleCloseEdit}
					onSubmit={handlers.handleUpdate}
				/>
			)}
			<ConfirmDeleteModal
				opened={state.deleteTarget !== null}
				entityName={state.deleteTarget?.name ?? ''}
				loading={state.isDeleting}
				onClose={handlers.handleCloseDelete}
				onConfirm={() => void handlers.handleDelete()}
			/>
		</section>
	);
};
