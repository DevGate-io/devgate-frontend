import { Button, Text } from '@mantine/core';
import type { FC } from 'react';
import { ADMIN_INTEGRATIONS_MODAL_LABELS } from '@/views/admin-integrations/constants';
import { CopyFieldRow } from '@/views/admin-integrations/ui/integration-connect-modal/ui/copy-field-row';
import css from '../../index.module.css';

type IntegrationConnectWebhookStageProps = {
	instructions: string;
	webhookUrlLabel: string;
	webhookUrl: string;
	webhookSecretLabel: string;
	webhookSecret: string;
	onClose: () => void;
};

export const IntegrationConnectWebhookStage: FC<
	IntegrationConnectWebhookStageProps
> = ({
	instructions,
	webhookUrlLabel,
	webhookUrl,
	webhookSecretLabel,
	webhookSecret,
	onClose,
}) => {
	return (
		<div className={css.webhookBody}>
			<Text size='sm' c='dimmed'>
				{instructions}
			</Text>

			<CopyFieldRow label={webhookUrlLabel} value={webhookUrl} />

			<CopyFieldRow label={webhookSecretLabel} value={webhookSecret} mono />

			<div className={css.actions}>
				<Button onClick={onClose} radius='md' size='sm'>
					{ADMIN_INTEGRATIONS_MODAL_LABELS.done}
				</Button>
			</div>
		</div>
	);
};
