import { ActionIcon, Button } from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import type { FC } from 'react';
import {
	IntegrationStatus,
	type IntegrationType,
} from '@/entities/integration';
import { formatLabel } from '@/shared/lib/format-label';
import {
	ADMIN_INTEGRATIONS_LABELS,
	ADMIN_INTEGRATIONS_MODAL_LABELS,
} from '@/views/admin-integrations/constants';
import css from '../../index.module.css';

type IntegrationCardActionsProps = {
	integration: IntegrationType;
	supportsTokenConnect: boolean;
	onEdit: (integration: IntegrationType) => void;
	onDelete: (integration: IntegrationType) => void;
	onConnect: (integration: IntegrationType) => void;
	onShowRepos: (integration: IntegrationType) => void;
};

export const IntegrationCardActions: FC<IntegrationCardActionsProps> = ({
	integration,
	supportsTokenConnect,
	onEdit,
	onDelete,
	onConnect,
	onShowRepos,
}) => {
	return (
		<div className={css.footer}>
			<nav
				className={css.actions}
				aria-label={formatLabel(ADMIN_INTEGRATIONS_LABELS.actionsAriaLabel, {
					name: integration.name,
				})}
			>
				{integration.configUrl && (
					<a
						className={css.actionLink}
						href={integration.configUrl}
						target='_blank'
						rel='noopener noreferrer'
					>
						{ADMIN_INTEGRATIONS_LABELS.configLink}
					</a>
				)}
				{integration.docsUrl && (
					<a
						className={css.actionLink}
						href={integration.docsUrl}
						target='_blank'
						rel='noopener noreferrer'
					>
						{ADMIN_INTEGRATIONS_LABELS.docsLink}
					</a>
				)}
			</nav>

			<div className={css.manageActions}>
				{supportsTokenConnect && (
					<Button
						variant='light'
						size='compact-sm'
						onClick={() => onConnect(integration)}
					>
						{ADMIN_INTEGRATIONS_LABELS.connectButton}
					</Button>
				)}

				{supportsTokenConnect &&
					integration.status === IntegrationStatus.CONNECTED && (
						<Button
							variant='light'
							size='compact-sm'
							onClick={() => onShowRepos(integration)}
						>
							{ADMIN_INTEGRATIONS_LABELS.reposButton}
						</Button>
					)}

				<ActionIcon
					variant='subtle'
					aria-label={ADMIN_INTEGRATIONS_MODAL_LABELS.editIntegration}
					onClick={() => onEdit(integration)}
				>
					<IconPencil aria-hidden='true' size={16} />
				</ActionIcon>

				<ActionIcon
					variant='subtle'
					color='danger'
					aria-label={ADMIN_INTEGRATIONS_MODAL_LABELS.deleteIntegration}
					onClick={() => onDelete(integration)}
				>
					<IconTrash aria-hidden='true' size={16} />
				</ActionIcon>
			</div>
		</div>
	);
};
