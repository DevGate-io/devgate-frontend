import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { ADMIN_INTEGRATIONS_LABELS } from '@/views/admin-integrations/constants';
import { IntegrationCard } from '@/views/admin-integrations/ui/integration-card';
import css from '../../index.module.css';

type IntegrationListProps = {
	integrations: IntegrationType[];
	onEdit: (integration: IntegrationType) => void;
	onDelete: (integration: IntegrationType) => void;
	onConnect: (integration: IntegrationType) => void;
	onShowRepos: (integration: IntegrationType) => void;
};

export const IntegrationList: FC<IntegrationListProps> = ({
	integrations,
	onEdit,
	onDelete,
	onConnect,
	onShowRepos,
}) => {
	return (
		<ContentBuilder
			data={integrations}
			emptyState={{
				title: ADMIN_INTEGRATIONS_LABELS.emptyTitle,
				description: ADMIN_INTEGRATIONS_LABELS.emptyDescription,
			}}
		>
			{(items) => (
				<ul className={css.grid}>
					{items.map((integration) => (
						<li key={integration.id}>
							<IntegrationCard
								integration={integration}
								onEdit={onEdit}
								onDelete={onDelete}
								onConnect={onConnect}
								onShowRepos={onShowRepos}
							/>
						</li>
					))}
				</ul>
			)}
		</ContentBuilder>
	);
};
