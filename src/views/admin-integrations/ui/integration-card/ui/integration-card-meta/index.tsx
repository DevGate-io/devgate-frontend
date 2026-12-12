import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { formatRelativeTime } from '@/shared/lib/format-relative-time';
import {
	ADMIN_INTEGRATIONS_LABELS,
	KIND_LABEL,
} from '@/views/admin-integrations/constants';
import css from '../../index.module.css';

type IntegrationCardMetaProps = {
	integration: IntegrationType;
};

export const IntegrationCardMeta: FC<IntegrationCardMetaProps> = ({
	integration,
}) => {
	return (
		<dl className={css.meta}>
			<div className={css.metaItem}>
				<dt className={css.metaLabel}>{ADMIN_INTEGRATIONS_LABELS.kindLabel}</dt>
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
	);
};
