import { Badge } from '@mantine/core';
import { IconExternalLink } from '@tabler/icons-react';
import Link from 'next/link';
import type { FC } from 'react';
import type { ServiceType } from '@/entities/service';
import { pageConfig } from '@/shared/config/page.config';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { EmptyState } from '@/shared/ui/empty-state';
import { getHealthBadgeColor } from '@/views/catalog/lib/get-health-color';
import { PROJECT_DETAIL_LABELS } from '@/views/project-detail/constants';
import css from './index.module.css';

type ProjectServicesListProps = {
	services: ServiceType[];
};

export const ProjectServicesList: FC<ProjectServicesListProps> = ({
	services,
}) => {
	return (
		<section className={css.root}>
			<h2 className={css.title}>{PROJECT_DETAIL_LABELS.servicesTitle}</h2>

			<ContentBuilder
				data={services}
				empty={
					<EmptyState
						variant='inline'
						title={PROJECT_DETAIL_LABELS.servicesEmpty}
					/>
				}
			>
				{(items) => (
					<ul className={css.list}>
						{items.map((service) => (
							<li key={service.id} className={css.item}>
								<Link
									className={css.link}
									href={pageConfig.catalog.service(service.id)}
								>
									<span className={css.name}>{service.name}</span>
									{service.description && (
										<span className={css.description}>
											{service.description}
										</span>
									)}
								</Link>
								<div className={css.side}>
									{service.repoUrl && (
										<a
											className={css.repoLink}
											href={service.repoUrl}
											target='_blank'
											rel='noopener noreferrer'
											aria-label={PROJECT_DETAIL_LABELS.openRepo}
										>
											<IconExternalLink aria-hidden='true' size={16} />
										</a>
									)}
									<Badge
										variant='light'
										color={getHealthBadgeColor(service.health)}
										radius='sm'
										size='xs'
										className={css.health}
									>
										{service.health}
									</Badge>
								</div>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</section>
	);
};
