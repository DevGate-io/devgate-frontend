'use client';

import {
	ActionIcon,
	Anchor,
	Button,
	CopyButton,
	Modal,
	PasswordInput,
	Text,
	TextInput,
} from '@mantine/core';
import { IconCheck, IconCopy } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import { type FC, type FormEvent, useState } from 'react';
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
import css from './index.module.css';

type IntegrationConnectModalProps = {
	opened: boolean;
	onClose: () => void;
	integration: IntegrationType | null;
};

type ConnectStage = 'token' | 'webhook';

export const IntegrationConnectModal: FC<IntegrationConnectModalProps> = ({
	opened,
	onClose,
	integration,
}) => {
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

	if (integration == null) {
		return null;
	}

	const isGitlab = isGitlabProvider(integration.provider);
	const providerLabels =
		PROVIDER_CONNECT_LABELS[isGitlab ? 'gitlab' : 'github'];
	const tokenCreateUrl = isGitlab
		? gitlabTokenCreateUrl(integration.provider)
		: GITHUB_TOKEN_CREATE_URL;

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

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

	const title =
		stage === 'token'
			? providerLabels.title
			: ADMIN_INTEGRATIONS_MODAL_LABELS.webhookTitle;

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={title}
			radius='xl'
			size='md'
		>
			{stage === 'token' && (
				<form onSubmit={handleSubmit}>
					<div className={css.fields}>
						<Text size='sm' c='dimmed'>
							{providerLabels.scopeHint}
						</Text>

						<Anchor
							href={tokenCreateUrl}
							target='_blank'
							rel='noopener noreferrer'
							size='sm'
						>
							{providerLabels.createTokenLink}
						</Anchor>

						<PasswordInput
							value={token}
							onChange={(event) => setToken(event.currentTarget.value)}
							label={providerLabels.tokenLabel}
							placeholder={providerLabels.tokenPlaceholder}
							error={tokenError}
							radius='md'
							size='sm'
						/>

						{connectErrorMessage && (
							<Text size='sm' c='danger'>
								{connectErrorMessage}
							</Text>
						)}
					</div>

					<div className={css.actions}>
						<Button
							type='button'
							variant='default'
							onClick={onClose}
							radius='md'
							size='sm'
						>
							{ADMIN_INTEGRATIONS_MODAL_LABELS.cancel}
						</Button>
						<Button
							type='submit'
							loading={connectMutation.isLoading}
							radius='md'
							size='sm'
						>
							{ADMIN_INTEGRATIONS_MODAL_LABELS.connectSubmit}
						</Button>
					</div>
				</form>
			)}

			{stage === 'webhook' && webhookData && (
				<div className={css.webhookBody}>
					<Text size='sm' c='dimmed'>
						{providerLabels.webhookInstructions}
					</Text>

					<div className={css.copyRow}>
						<TextInput
							className={css.copyField}
							label={ADMIN_INTEGRATIONS_MODAL_LABELS.webhookUrlLabel}
							value={webhookData.webhookUrl ?? ''}
							readOnly
							radius='md'
							size='sm'
						/>
						<CopyButton value={webhookData.webhookUrl ?? ''}>
							{({ copied, copy }) => (
								<ActionIcon
									variant='light'
									size='lg'
									radius='md'
									onClick={copy}
									aria-label={ADMIN_INTEGRATIONS_MODAL_LABELS.copyLabel}
								>
									{copied ? (
										<IconCheck aria-hidden='true' size={16} />
									) : (
										<IconCopy aria-hidden='true' size={16} />
									)}
								</ActionIcon>
							)}
						</CopyButton>
					</div>

					<div className={css.copyRow}>
						<TextInput
							className={css.copyField}
							classNames={{ input: css.mono }}
							label={providerLabels.webhookSecretLabel}
							value={webhookData.webhookSecret ?? ''}
							readOnly
							radius='md'
							size='sm'
						/>
						<CopyButton value={webhookData.webhookSecret ?? ''}>
							{({ copied, copy }) => (
								<ActionIcon
									variant='light'
									size='lg'
									radius='md'
									onClick={copy}
									aria-label={ADMIN_INTEGRATIONS_MODAL_LABELS.copyLabel}
								>
									{copied ? (
										<IconCheck aria-hidden='true' size={16} />
									) : (
										<IconCopy aria-hidden='true' size={16} />
									)}
								</ActionIcon>
							)}
						</CopyButton>
					</div>

					<div className={css.actions}>
						<Button onClick={onClose} radius='md' size='sm'>
							{ADMIN_INTEGRATIONS_MODAL_LABELS.done}
						</Button>
					</div>
				</div>
			)}
		</Modal>
	);
};
