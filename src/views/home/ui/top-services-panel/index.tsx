import type { FC } from 'react';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { EmptyState } from '@/shared/ui/empty-state';
import { HOME_LABELS } from '@/views/home/constants';
import type { TopServiceType } from '@/views/home/types';
import { ServiceUsageItem } from '@/views/home/ui/service-usage-item';
import css from './index.module.css';

type TopServicesPanelProps = {
	topServices: TopServiceType[];
};

const TITLE_ID = 'home-top-services-title';

export const TopServicesPanel: FC<TopServicesPanelProps> = ({
	topServices,
}) => {
	return (
		<section className={css.panel} aria-labelledby={TITLE_ID}>
			<h2 id={TITLE_ID} className={css.panelTitle}>
				{HOME_LABELS.topServicesTitle}
			</h2>
			<ContentBuilder
				data={topServices}
				empty={
					<EmptyState variant='inline' title={HOME_LABELS.topServicesEmpty} />
				}
			>
				{(items) => (
					<ul className={css.list}>
						{items.map((service) => (
							<li key={service.id}>
								<ServiceUsageItem service={service} />
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</section>
	);
};
