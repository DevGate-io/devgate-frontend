import { Anchor, Button, PasswordInput, Text } from '@mantine/core';
import type { FC, FormEvent } from 'react';
import { ADMIN_INTEGRATIONS_MODAL_LABELS } from '@/views/admin-integrations/constants';
import css from '../../index.module.css';

type IntegrationConnectTokenStageProps = {
	scopeHint: string;
	tokenCreateUrl: string;
	createTokenLink: string;
	tokenLabel: string;
	tokenPlaceholder: string;
	token: string;
	tokenError: string | null;
	connectErrorMessage: string | null;
	isConnecting: boolean;
	onTokenChange: (value: string) => void;
	onSubmit: (event: FormEvent<HTMLFormElement>) => void;
	onClose: () => void;
};

export const IntegrationConnectTokenStage: FC<
	IntegrationConnectTokenStageProps
> = ({
	scopeHint,
	tokenCreateUrl,
	createTokenLink,
	tokenLabel,
	tokenPlaceholder,
	token,
	tokenError,
	connectErrorMessage,
	isConnecting,
	onTokenChange,
	onSubmit,
	onClose,
}) => {
	return (
		<form onSubmit={onSubmit}>
			<div className={css.fields}>
				<Text size='sm' c='dimmed'>
					{scopeHint}
				</Text>

				<Anchor
					href={tokenCreateUrl}
					target='_blank'
					rel='noopener noreferrer'
					size='sm'
				>
					{createTokenLink}
				</Anchor>

				<PasswordInput
					value={token}
					onChange={(event) => onTokenChange(event.currentTarget.value)}
					label={tokenLabel}
					placeholder={tokenPlaceholder}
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
				<Button type='submit' loading={isConnecting} radius='md' size='sm'>
					{ADMIN_INTEGRATIONS_MODAL_LABELS.connectSubmit}
				</Button>
			</div>
		</form>
	);
};
