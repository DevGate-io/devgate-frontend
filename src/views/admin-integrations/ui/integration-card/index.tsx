import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { supportsTokenConnect } from '@/views/admin-integrations/ui/integration-card/lib/supports-token-connect';
import { IntegrationCardActions } from '@/views/admin-integrations/ui/integration-card/ui/integration-card-actions';
import { IntegrationCardHeader } from '@/views/admin-integrations/ui/integration-card/ui/integration-card-header';
import { IntegrationCardMeta } from '@/views/admin-integrations/ui/integration-card/ui/integration-card-meta';
import css from './index.module.css';

type IntegrationCardProps = {
	integration: IntegrationType;
	onEdit: (integration: IntegrationType) => void;
	onDelete: (integration: IntegrationType) => void;
	onConnect: (integration: IntegrationType) => void;
	onShowRepos: (integration: IntegrationType) => void;
};

export const IntegrationCard: FC<IntegrationCardProps> = ({
	integration,
	onEdit,
	onDelete,
	onConnect,
	onShowRepos,
}) => {
	const canConnectWithToken = supportsTokenConnect(integration.provider);

	return (
		<article className={css.root}>
			<IntegrationCardHeader integration={integration} />

			<p className={css.description}>{integration.description}</p>

			{integration.statusMessage && (
				<p className={css.statusMessage}>{integration.statusMessage}</p>
			)}

			<IntegrationCardMeta integration={integration} />

			<IntegrationCardActions
				integration={integration}
				supportsTokenConnect={canConnectWithToken}
				onEdit={onEdit}
				onDelete={onDelete}
				onConnect={onConnect}
				onShowRepos={onShowRepos}
			/>
		</article>
	);
};
