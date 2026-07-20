'use client';

import { Button } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import { type FC, useState } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { PageHeader } from '@/shared/ui/page-header';
import { ADMIN_INTEGRATIONS_LABELS } from '@/views/admin-integrations/constants';
import { useCreateIntegration } from '@/views/admin-integrations/hooks/use-create-integration';
import { useDeleteIntegration } from '@/views/admin-integrations/hooks/use-delete-integration';
import { useUpdateIntegration } from '@/views/admin-integrations/hooks/use-update-integration';
import { IntegrationCard } from '@/views/admin-integrations/ui/integration-card';
import { IntegrationConnectModal } from '@/views/admin-integrations/ui/integration-connect-modal';
import { IntegrationDeleteModal } from '@/views/admin-integrations/ui/integration-delete-modal';
import { IntegrationFormModal } from '@/views/admin-integrations/ui/integration-form-modal';
import { IntegrationReposModal } from '@/views/admin-integrations/ui/integration-repos-modal';
import css from './index.module.css';

type AdminIntegrationsViewProps = {
	integrations: IntegrationType[];
};

export const AdminIntegrationsView: FC<AdminIntegrationsViewProps> = ({
	integrations,
}) => {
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

	const handleEdit = (integration: IntegrationType) => {
		setEditIntegration(integration);
	};

	const handleDelete = (integration: IntegrationType) => {
		setDeleteIntegration(integration);
	};

	return (
		<div className={css.root}>
			<PageHeader
				title={ADMIN_INTEGRATIONS_LABELS.title}
				description={ADMIN_INTEGRATIONS_LABELS.description}
				actions={
					<Button
						onClick={() => setCreateOpen(true)}
						leftSection={<IconPlus />}
					>
						{ADMIN_INTEGRATIONS_LABELS.addIntegration}
					</Button>
				}
			/>

			<ContentBuilder
				data={integrations}
				emptyState={{
					title: ADMIN_INTEGRATIONS_LABELS.emptyTitle,
					description: ADMIN_INTEGRATIONS_LABELS.emptyDescription,
				}}
			>
				{(items) => (
					<ul className={css.grid}>
						{items.map((integration) => (
							<li key={integration.id}>
								<IntegrationCard
									integration={integration}
									onEdit={handleEdit}
									onDelete={handleDelete}
									onConnect={(target) => setConnectIntegrationTarget(target)}
									onShowRepos={(target) => setReposIntegrationTarget(target)}
								/>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>

			<IntegrationFormModal
				opened={createOpen}
				onClose={() => setCreateOpen(false)}
				onSubmit={(values) => {
					createMutation.mutate(
						{
							name: values.name,
							provider: values.provider,
							kind: values.kind,
							status: values.status,
							description: values.description,
							configUrl: values.configUrl.trim() || undefined,
							docsUrl: values.docsUrl.trim() || undefined,
						},
						{
							onSuccess: () => setCreateOpen(false),
						},
					);
				}}
				loading={createMutation.isLoading}
				mode='create'
			/>

			<IntegrationFormModal
				// Remounts the form (and its uncontrolled useForm state) per edited
				// integration — initialValues is otherwise only read on first mount.
				key={editIntegration?.id ?? 'edit'}
				opened={editIntegration != null}
				onClose={() => setEditIntegration(null)}
				onSubmit={(values) => {
					if (!editIntegration) {
						return;
					}
					updateMutation.mutate(
						{
							id: editIntegration.id,
							dto: {
								name: values.name,
								provider: values.provider,
								kind: values.kind,
								status: values.status,
								description: values.description,
								configUrl: values.configUrl.trim() || undefined,
								docsUrl: values.docsUrl.trim() || undefined,
							},
						},
						{
							onSuccess: () => setEditIntegration(null),
						},
					);
				}}
				loading={updateMutation.isLoading}
				mode='edit'
				initialValues={{
					name: editIntegration?.name,
					provider: editIntegration?.provider,
					kind: editIntegration?.kind,
					status: editIntegration?.status,
					description: editIntegration?.description,
					configUrl: editIntegration?.configUrl,
					docsUrl: editIntegration?.docsUrl,
				}}
			/>

			<IntegrationDeleteModal
				opened={deleteIntegration != null}
				onClose={() => setDeleteIntegration(null)}
				onConfirm={() => {
					if (!deleteIntegration) {
						return;
					}
					deleteMutation.mutate(deleteIntegration.id, {
						onSuccess: () => setDeleteIntegration(null),
					});
				}}
				integration={deleteIntegration}
				loading={deleteMutation.isLoading}
			/>

			<IntegrationConnectModal
				// Same key-per-target trick as the edit modal above: remounts the
				// connect modal's internal stage/token state per integration.
				key={connectIntegrationTarget?.id ?? 'connect'}
				opened={connectIntegrationTarget != null}
				onClose={() => setConnectIntegrationTarget(null)}
				integration={connectIntegrationTarget}
			/>

			<IntegrationReposModal
				key={reposIntegrationTarget?.id ?? 'repos'}
				opened={reposIntegrationTarget != null}
				onClose={() => setReposIntegrationTarget(null)}
				integration={reposIntegrationTarget}
			/>
		</div>
	);
};
