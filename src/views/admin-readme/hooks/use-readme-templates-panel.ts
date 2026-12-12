'use client';

import { useState } from 'react';
import type { ReadmeTemplateType } from '@/entities/readme';
import { useReadmeTemplateActions } from '@/views/admin-readme/hooks/use-readme-template-actions';
import type { ReadmeTemplateFormSubmitType } from '@/views/admin-readme/hooks/use-readme-template-form';

export const useReadmeTemplatesPanel = () => {
	const actions = useReadmeTemplateActions();
	const [createOpen, setCreateOpen] = useState(false);
	const [editTemplate, setEditTemplate] = useState<ReadmeTemplateType | null>(
		null,
	);
	const [deleteTarget, setDeleteTarget] = useState<ReadmeTemplateType | null>(
		null,
	);

	const handleOpenCreate = () => setCreateOpen(true);
	const handleCloseCreate = () => setCreateOpen(false);

	const handleOpenEdit = (template: ReadmeTemplateType) =>
		setEditTemplate(template);
	const handleCloseEdit = () => setEditTemplate(null);

	const handleOpenDelete = (template: ReadmeTemplateType) =>
		setDeleteTarget(template);
	const handleCloseDelete = () => setDeleteTarget(null);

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

		try {
			await actions.update({ id: editTemplate.id, dto });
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

	return {
		state: {
			createOpen,
			editTemplate,
			deleteTarget,
			isCreating: actions.isCreating,
			isUpdating: actions.isUpdating,
			isDeleting: actions.isDeleting,
		},
		handlers: {
			handleOpenCreate,
			handleCloseCreate,
			handleOpenEdit,
			handleCloseEdit,
			handleOpenDelete,
			handleCloseDelete,
			handleCreate,
			handleUpdate,
			handleDelete,
		},
	};
};
