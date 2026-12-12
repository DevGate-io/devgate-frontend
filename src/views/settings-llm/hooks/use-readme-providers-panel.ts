'use client';

import { useState } from 'react';
import type { ReadmeProviderType } from '@/entities/readme';
import type { ReadmeProviderCreateType } from '@/shared/api/readme/create-readme-provider';
import type { ReadmeProviderUpdateType } from '@/shared/api/readme/update-readme-provider';
import { useReadmeProviderActions } from '@/views/settings-llm/hooks/use-readme-provider-actions';
import type { ReadmeProviderFormSubmitType } from '@/views/settings-llm/hooks/use-readme-provider-form';

const buildCreateDto = (
	values: ReadmeProviderFormSubmitType,
): ReadmeProviderCreateType => ({
	name: values.name,
	kind: values.kind,
	baseUrl: values.baseUrl,
	model: values.model,
	models: values.models,
	apiKey: values.apiKey,
	apiKeyHeader: values.apiKeyHeader,
	chatPath: values.chatPath,
	isDefault: values.isDefault,
});

const buildUpdateDto = (
	values: ReadmeProviderFormSubmitType,
): ReadmeProviderUpdateType => ({
	name: values.name,
	kind: values.kind,
	baseUrl: values.baseUrl,
	model: values.model,
	models: values.models,
	...(values.apiKey ? { apiKey: values.apiKey } : {}),
	clearApiKey: values.clearApiKey,
	apiKeyHeader: values.apiKeyHeader,
	chatPath: values.chatPath,
	isDefault: values.isDefault,
	isActive: values.isActive,
});

export const useReadmeProvidersPanel = () => {
	const actions = useReadmeProviderActions();
	const [createOpen, setCreateOpen] = useState(false);
	const [editProvider, setEditProvider] = useState<ReadmeProviderType | null>(
		null,
	);
	const [deleteTarget, setDeleteTarget] = useState<ReadmeProviderType | null>(
		null,
	);

	const handleOpenCreate = () => setCreateOpen(true);
	const handleCloseCreate = () => setCreateOpen(false);

	const handleOpenEdit = (provider: ReadmeProviderType) =>
		setEditProvider(provider);
	const handleCloseEdit = () => setEditProvider(null);

	const handleOpenDelete = (provider: ReadmeProviderType) =>
		setDeleteTarget(provider);
	const handleCloseDelete = () => setDeleteTarget(null);

	const handleCreate = async (values: ReadmeProviderFormSubmitType) => {
		try {
			await actions.create(buildCreateDto(values));
			setCreateOpen(false);
		} catch {
			return;
		}
	};

	const handleUpdate = async (values: ReadmeProviderFormSubmitType) => {
		if (!editProvider) {
			return;
		}

		try {
			await actions.update({
				id: editProvider.id,
				dto: buildUpdateDto(values),
			});
			setEditProvider(null);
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
			editProvider,
			deleteTarget,
			isCreating: actions.isCreating,
			isUpdating: actions.isUpdating,
			isDeleting: actions.isDeleting,
			testingId: actions.testingId,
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
			handleTest: actions.test,
		},
	};
};
