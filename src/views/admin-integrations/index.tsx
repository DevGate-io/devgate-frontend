'use client';

import { Button } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { PageHeader } from '@/shared/ui/page-header';
import { ADMIN_INTEGRATIONS_LABELS } from '@/views/admin-integrations/constants';
import { useAdminIntegrations } from '@/views/admin-integrations/hooks/use-admin-integrations';
import { IntegrationConnectModal } from '@/views/admin-integrations/ui/integration-connect-modal';
import { IntegrationDeleteModal } from '@/views/admin-integrations/ui/integration-delete-modal';
import { IntegrationFormModal } from '@/views/admin-integrations/ui/integration-form-modal';
import { IntegrationList } from '@/views/admin-integrations/ui/integration-list';
import { IntegrationReposModal } from '@/views/admin-integrations/ui/integration-repos-modal';
import css from './index.module.css';

type AdminIntegrationsViewProps = {
	integrations: IntegrationType[];
};

export const AdminIntegrationsView: FC<AdminIntegrationsViewProps> = ({
	integrations,
}) => {
	const { state, handlers } = useAdminIntegrations();

	return (
		<div className={css.root}>
			<PageHeader
				title={ADMIN_INTEGRATIONS_LABELS.title}
				description={ADMIN_INTEGRATIONS_LABELS.description}
				actions={
					<Button onClick={handlers.openCreate} leftSection={<IconPlus />}>
						{ADMIN_INTEGRATIONS_LABELS.addIntegration}
					</Button>
				}
			/>

			<IntegrationList
				integrations={integrations}
				onEdit={handlers.handleEdit}
				onDelete={handlers.handleDelete}
				onConnect={handlers.handleConnect}
				onShowRepos={handlers.handleShowRepos}
			/>

			<IntegrationFormModal
				opened={state.createOpen}
				onClose={handlers.closeCreate}
				onSubmit={handlers.handleCreate}
				loading={state.isCreating}
				mode='create'
			/>

			<IntegrationFormModal
				// Remounts the form (and its uncontrolled useForm state) per edited
				// integration — initialValues is otherwise only read on first mount.
				key={state.editIntegration?.id ?? 'edit'}
				opened={state.editIntegration != null}
				onClose={handlers.closeEdit}
				onSubmit={handlers.handleUpdate}
				loading={state.isUpdating}
				mode='edit'
				initialValues={{
					name: state.editIntegration?.name,
					provider: state.editIntegration?.provider,
					kind: state.editIntegration?.kind,
					status: state.editIntegration?.status,
					description: state.editIntegration?.description,
					configUrl: state.editIntegration?.configUrl,
					docsUrl: state.editIntegration?.docsUrl,
				}}
			/>

			<IntegrationDeleteModal
				opened={state.deleteIntegration != null}
				onClose={handlers.closeDelete}
				onConfirm={handlers.handleConfirmDelete}
				integration={state.deleteIntegration}
				loading={state.isDeleting}
			/>

			<IntegrationConnectModal
				// Same key-per-target trick as the edit modal above: remounts the
				// connect modal's internal stage/token state per integration.
				key={state.connectIntegrationTarget?.id ?? 'connect'}
				opened={state.connectIntegrationTarget != null}
				onClose={handlers.closeConnect}
				integration={state.connectIntegrationTarget}
			/>

			<IntegrationReposModal
				key={state.reposIntegrationTarget?.id ?? 'repos'}
				opened={state.reposIntegrationTarget != null}
				onClose={handlers.closeRepos}
				integration={state.reposIntegrationTarget}
			/>
		</div>
	);
};
