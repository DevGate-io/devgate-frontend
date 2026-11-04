'use client';

import { Button } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import type { FC } from 'react';
import { useState } from 'react';
import type { ReadmeTemplateType } from '@/entities/readme';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { ADMIN_README_LABELS } from '@/views/admin-readme/constants';
import { useReadmeTemplateActions } from '@/views/admin-readme/hooks/use-readme-template-actions';
import type { ReadmeTemplateFormSubmitType } from '@/views/admin-readme/hooks/use-readme-template-form';
import { ConfirmDeleteModal } from '@/views/admin-readme/ui/confirm-delete-modal';
import { TemplateCard } from '@/views/admin-readme/ui/template-card';
import { TemplateFormModal } from '@/views/admin-readme/ui/template-form-modal';
import css from './index.module.css';

type TemplatesPanelProps = {
	templates: ReadmeTemplateType[];
};

export const TemplatesPanel: FC<TemplatesPanelProps> = ({ templates }) => {
	const actions = useReadmeTemplateActions();
	const [createOpen, setCreateOpen] = useState(false);
	const [editTemplate, setEditTemplate] = useState<ReadmeTemplateType | null>(
		null,
	);
	const [deleteTarget, setDeleteTarget] = useState<ReadmeTemplateType | null>(
		null,
	);

	const handleCreate = async (dto: ReadmeTemplateFormSubmitType) => {
		try {
			await actions.create(dto);
			setCreateOpen(false);
		} catch {
			return;
		}
	};

	const handleUpdate = async (dto: ReadmeTemplateFormSubmitType) => {
		if (!editTemplate) {
			return;
		}
		const { isActive, ...rest } = dto;
		try {
			await actions.update({
				id: editTemplate.id,
				dto: { ...rest, isActive },
			});
			setEditTemplate(null);
		} catch {
			return;
		}
	};

	const handleDelete = async () => {
		if (!deleteTarget) {
			return;
		}
		try {
			await actions.remove(deleteTarget.id);
			setDeleteTarget(null);
		} catch {
			return;
		}
	};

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
					onClick={() => setCreateOpen(true)}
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
									onEdit={setEditTemplate}
									onDelete={setDeleteTarget}
								/>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>

			{createOpen && (
				<TemplateFormModal
					opened={createOpen}
					loading={actions.isCreating}
					onClose={() => setCreateOpen(false)}
					onSubmit={handleCreate}
				/>
			)}
			{editTemplate && (
				<TemplateFormModal
					key={editTemplate.id}
					opened
					template={editTemplate}
					loading={actions.isUpdating}
					onClose={() => setEditTemplate(null)}
					onSubmit={handleUpdate}
				/>
			)}
			<ConfirmDeleteModal
				opened={deleteTarget !== null}
				entityName={deleteTarget?.name ?? ''}
				loading={actions.isDeleting}
				onClose={() => setDeleteTarget(null)}
				onConfirm={() => void handleDelete()}
			/>
		</section>
	);
};
