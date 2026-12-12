'use client';

import { Modal } from '@mantine/core';
import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { ADMIN_INTEGRATIONS_MODAL_LABELS } from '@/views/admin-integrations/constants';
import { useIntegrationConnectModal } from '@/views/admin-integrations/hooks/use-integration-connect-modal';
import { IntegrationConnectTokenStage } from '@/views/admin-integrations/ui/integration-connect-modal/ui/integration-connect-token-stage';
import { IntegrationConnectWebhookStage } from '@/views/admin-integrations/ui/integration-connect-modal/ui/integration-connect-webhook-stage';

type IntegrationConnectModalProps = {
	opened: boolean;
	onClose: () => void;
	integration: IntegrationType | null;
};

export const IntegrationConnectModal: FC<IntegrationConnectModalProps> = ({
	opened,
	onClose,
	integration,
}) => {
	const { state, handlers } = useIntegrationConnectModal(integration);

	if (integration == null) {
		return null;
	}

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={state.title}
			radius='xl'
			size='md'
		>
			{state.stage === 'token' && (
				<IntegrationConnectTokenStage
					scopeHint={state.providerLabels.scopeHint}
					tokenCreateUrl={state.tokenCreateUrl}
					createTokenLink={state.providerLabels.createTokenLink}
					tokenLabel={state.providerLabels.tokenLabel}
					tokenPlaceholder={state.providerLabels.tokenPlaceholder}
					token={state.token}
					tokenError={state.tokenError}
					connectErrorMessage={state.connectErrorMessage}
					isConnecting={state.isConnecting}
					onTokenChange={handlers.handleTokenChange}
					onSubmit={handlers.handleSubmit}
					onClose={onClose}
				/>
			)}

			{state.stage === 'webhook' && state.webhookData && (
				<IntegrationConnectWebhookStage
					instructions={state.providerLabels.webhookInstructions}
					webhookUrlLabel={ADMIN_INTEGRATIONS_MODAL_LABELS.webhookUrlLabel}
					webhookUrl={state.webhookData.webhookUrl ?? ''}
					webhookSecretLabel={state.providerLabels.webhookSecretLabel}
					webhookSecret={state.webhookData.webhookSecret ?? ''}
					onClose={onClose}
				/>
			)}
		</Modal>
	);
};
