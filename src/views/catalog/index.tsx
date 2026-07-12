import type { FC } from 'react';
import type { ServiceType } from '@/entities/service';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { PageHeader } from '@/shared/ui/page-header';
import { CATALOG_LABELS } from '@/views/catalog/constants';
import { CatalogToolbar } from '@/views/catalog/ui/catalog-toolbar';
import { CreateServiceButton } from '@/views/catalog/ui/create-service-button';
import { ServiceCard } from '@/views/catalog/ui/service-card';
import css from './index.module.css';

type CatalogViewProps = {
	services: ServiceType[];
	availableTags: string[];
};

export const CatalogView: FC<CatalogViewProps> = ({
	services,
	availableTags,
}) => {
	return (
		<div className={css.root}>
			<PageHeader
				title={CATALOG_LABELS.title}
				description={CATALOG_LABELS.description}
				actions={<CreateServiceButton />}
			/>

			<CatalogToolbar availableTags={availableTags} />

			<ContentBuilder
				data={services}
				emptyTitle={CATALOG_LABELS.emptyTitle}
				emptyDescription={CATALOG_LABELS.emptyDescription}
			>
				{(items) => (
					<ul className={css.grid}>
						{items.map((service) => (
							<li key={service.id}>
								<ServiceCard service={service} />
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</div>
	);
};
