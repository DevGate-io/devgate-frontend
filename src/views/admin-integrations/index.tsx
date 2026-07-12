import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { PageHeader } from '@/shared/ui/page-header';
import { ADMIN_INTEGRATIONS_LABELS } from '@/views/admin-integrations/constants';
import { IntegrationCard } from '@/views/admin-integrations/ui/integration-card';
import css from './index.module.css';

type AdminIntegrationsViewProps = {
	integrations: IntegrationType[];
};

export const AdminIntegrationsView: FC<AdminIntegrationsViewProps> = ({
	integrations,
}) => {
	return (
		<div className={css.root}>
			<PageHeader
				title={ADMIN_INTEGRATIONS_LABELS.title}
				description={ADMIN_INTEGRATIONS_LABELS.description}
			/>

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
								<IntegrationCard integration={integration} />
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</div>
	);
};
