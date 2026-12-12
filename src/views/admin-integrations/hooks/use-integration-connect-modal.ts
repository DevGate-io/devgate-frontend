'use client';

import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import type { IntegrationType } from '@/entities/integration';
import type { ConnectIntegrationResponseType } from '@/shared/api/integrations/connect-integration';
import {
	gitlabTokenCreateUrl,
	isGitlabProvider,
} from '@/shared/lib/scm-provider';
import {
	ADMIN_INTEGRATIONS_MODAL_LABELS,
	GITHUB_TOKEN_CREATE_URL,
	PROVIDER_CONNECT_LABELS,
} from '@/views/admin-integrations/constants';
import { useConnectIntegration } from '@/views/admin-integrations/hooks/use-connect-integration';

type ConnectStage = 'token' | 'webhook';

export const useIntegrationConnectModal = (
	integration: IntegrationType | null,
) => {
	const [stage, setStage] = useState<ConnectStage>('token');
	const [token, setToken] = useState('');
	const [tokenError, setTokenError] = useState<string | null>(null);
	const [connectErrorMessage, setConnectErrorMessage] = useState<string | null>(
		null,
	);
	const [webhookData, setWebhookData] =
		useState<ConnectIntegrationResponseType | null>(null);

	const connectMutation = useConnectIntegration();
	const router = useRouter();

	const isGitlab = integration ? isGitlabProvider(integration.provider) : false;
	const providerLabels =
		PROVIDER_CONNECT_LABELS[isGitlab ? 'gitlab' : 'github'];
	const tokenCreateUrl =
		isGitlab && integration
			? gitlabTokenCreateUrl(integration.provider)
			: GITHUB_TOKEN_CREATE_URL;

	const handleTokenChange = (value: string) => setToken(value);

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		if (!integration) {
			return;
		}

		const accessToken = token.trim();

		if (accessToken.length === 0) {
			setTokenError(ADMIN_INTEGRATIONS_MODAL_LABELS.token.required);
			return;
		}

		setTokenError(null);
		setConnectErrorMessage(null);

		connectMutation.mutate(
			{ id: integration.id, accessToken },
			{
				onSuccess: (data) => {
					// The integration's status/lastSyncedAt already changed on the
					// backend either way — refresh so the card behind the modal
					// reflects it instead of showing stale data until reload.
					router.refresh();

					if (data.webhookUrl && data.webhookSecret) {
						setWebhookData(data);
						setStage('webhook');
						return;
					}

					setConnectErrorMessage(data.integration.statusMessage ?? null);
				},
			},
		);
	};

	return {
		state: {
			stage,
			token,
			tokenError,
			connectErrorMessage,
			webhookData,
			isConnecting: connectMutation.isLoading,
			providerLabels,
			tokenCreateUrl,
			title:
				stage === 'token'
					? providerLabels.title
					: ADMIN_INTEGRATIONS_MODAL_LABELS.webhookTitle,
		},
		handlers: { handleTokenChange, handleSubmit },
	};
};
