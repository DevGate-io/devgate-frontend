import type { FC } from 'react';
import type { ServiceType } from '@/entities/service';
import { formatLabel } from '@/shared/lib/format-label';
import { CATALOG_LABELS } from '@/views/catalog/constants';
import css from './index.module.css';
import { ServiceCardActions } from './ui/service-card-actions';
import { ServiceCardHeader } from './ui/service-card-header';
import { ServiceCardMeta } from './ui/service-card-meta';
import { ServiceCardTags } from './ui/service-card-tags';

type ServiceCardProps = {
	service: ServiceType;
};

export const ServiceCard: FC<ServiceCardProps> = ({ service }) => {
	return (
		<article className={css.root}>
			<ServiceCardHeader service={service} />

			{service.description && (
				<p className={css.description}>{service.description}</p>
			)}

			<ServiceCardMeta service={service} />

			<ServiceCardTags tags={service.tags} />

			<ServiceCardActions
				repoUrl={service.repoUrl}
				pipelineUrl={service.pipelineUrl}
				docsUrl={service.docsUrl}
				ariaLabel={formatLabel(CATALOG_LABELS.actionsAriaLabel, {
					name: service.name,
				})}
			/>
		</article>
	);
};
