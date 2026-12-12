'use client';

import { useState } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { useCreateIntegration } from '@/views/admin-integrations/hooks/use-create-integration';
import { useDeleteIntegration } from '@/views/admin-integrations/hooks/use-delete-integration';
import type { IntegrationFormValuesType } from '@/views/admin-integrations/hooks/use-integration-form-modal';
import { useUpdateIntegration } from '@/views/admin-integrations/hooks/use-update-integration';

const buildCreateDto = (values: IntegrationFormValuesType) => ({
	name: values.name,
	provider: values.provider,
	kind: values.kind,
	status: values.status,
	description: values.description,
	configUrl: values.configUrl.trim() || undefined,
	docsUrl: values.docsUrl.trim() || undefined,
});

export const useAdminIntegrations = () => {
	const [createOpen, setCreateOpen] = useState(false);
	const [editIntegration, setEditIntegration] =
		useState<IntegrationType | null>(null);
	const [deleteIntegration, setDeleteIntegration] =
		useState<IntegrationType | null>(null);
	const [connectIntegrationTarget, setConnectIntegrationTarget] =
		useState<IntegrationType | null>(null);
	const [reposIntegrationTarget, setReposIntegrationTarget] =
		useState<IntegrationType | null>(null);

	const createMutation = useCreateIntegration();
	const updateMutation = useUpdateIntegration();
	const deleteMutation = useDeleteIntegration();

	return {
		state: {
			createOpen,
			editIntegration,
			deleteIntegration,
			connectIntegrationTarget,
			reposIntegrationTarget,
			isCreating: createMutation.isLoading,
			isUpdating: updateMutation.isLoading,
			isDeleting: deleteMutation.isLoading,
		},
		handlers: {
			openCreate: () => setCreateOpen(true),
			closeCreate: () => setCreateOpen(false),
			handleEdit: (integration: IntegrationType) =>
				setEditIntegration(integration),
			closeEdit: () => setEditIntegration(null),
			handleDelete: (integration: IntegrationType) =>
				setDeleteIntegration(integration),
			closeDelete: () => setDeleteIntegration(null),
			handleConnect: (integration: IntegrationType) =>
				setConnectIntegrationTarget(integration),
			closeConnect: () => setConnectIntegrationTarget(null),
			handleShowRepos: (integration: IntegrationType) =>
				setReposIntegrationTarget(integration),
			closeRepos: () => setReposIntegrationTarget(null),
			handleCreate: (values: IntegrationFormValuesType) => {
				createMutation.mutate(buildCreateDto(values), {
					onSuccess: () => setCreateOpen(false),
				});
			},
			handleUpdate: (values: IntegrationFormValuesType) => {
				if (!editIntegration) {
					return;
				}

				updateMutation.mutate(
					{ id: editIntegration.id, dto: buildCreateDto(values) },
					{ onSuccess: () => setEditIntegration(null) },
				);
			},
			handleConfirmDelete: () => {
				if (!deleteIntegration) {
					return;
				}

				deleteMutation.mutate(deleteIntegration.id, {
					onSuccess: () => setDeleteIntegration(null),
				});
			},
		},
	};
};
