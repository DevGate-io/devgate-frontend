import { ActionIcon, Badge, Button } from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import type { FC } from 'react';
import {
	IntegrationStatus,
	type IntegrationType,
} from '@/entities/integration';
import { formatRelativeTime } from '@/shared/lib/format-relative-time';
import { isGithubProvider, isGitlabProvider } from '@/shared/lib/scm-provider';
import {
	ADMIN_INTEGRATIONS_LABELS,
	ADMIN_INTEGRATIONS_MODAL_LABELS,
	KIND_LABEL,
	STATUS_COLOR,
	STATUS_LABEL,
} from '@/views/admin-integrations/constants';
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
	const supportsTokenConnect =
		isGithubProvider(integration.provider) ||
		isGitlabProvider(integration.provider);
	return (
		<article className={css.root}>
			<header className={css.head}>
				<div className={css.heading}>
					<h2 className={css.name}>{integration.name}</h2>
					<span className={css.provider}>{integration.provider}</span>
				</div>
				<Badge
					variant='light'
					color={STATUS_COLOR[integration.status]}
					radius='sm'
					size='sm'
				>
					{STATUS_LABEL[integration.status]}
				</Badge>
			</header>

			<p className={css.description}>{integration.description}</p>

			{integration.statusMessage && (
				<p className={css.statusMessage}>{integration.statusMessage}</p>
			)}

			<dl className={css.meta}>
				<div className={css.metaItem}>
					<dt className={css.metaLabel}>тип</dt>
					<dd className={css.metaValue}>{KIND_LABEL[integration.kind]}</dd>
				</div>
				<div className={css.metaItem}>
					<dt className={css.metaLabel}>
						{ADMIN_INTEGRATIONS_LABELS.lastSyncedLabel}
					</dt>
					<dd className={css.metaValue}>
						{integration.lastSyncedAt ? (
							<time dateTime={integration.lastSyncedAt}>
								{formatRelativeTime(integration.lastSyncedAt)}
							</time>
						) : (
							<span className={css.muted}>
								{ADMIN_INTEGRATIONS_LABELS.neverSynced}
							</span>
						)}
					</dd>
				</div>
			</dl>

			<div className={css.footer}>
				<nav
					className={css.actions}
					aria-label={`Действия: ${integration.name}`}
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
		</article>
	);
};
