import { Badge } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import type { ServiceType } from '@/entities/service';
import { pageConfig } from '@/shared/config/page.config';
import { SERVICE_HEALTH_LABEL } from '@/views/catalog/constants';
import {
	getHealthBadgeColor,
	getHealthColor,
} from '@/views/catalog/lib/get-health-color';
import css from '../../index.module.css';

type ServiceCardHeaderProps = {
	service: ServiceType;
};

export const ServiceCardHeader: FC<ServiceCardHeaderProps> = ({ service }) => {
	return (
		<header className={css.head}>
			<div className={css.title}>
				<span
					className={css.dot}
					style={
						{ '--dot-color': getHealthColor(service.health) } as Record<
							string,
							string
						>
					}
					aria-hidden='true'
				/>
				<h2 className={css.name}>
					<Link
						className={css.nameLink}
						href={pageConfig.catalog.service(service.id)}
					>
						{service.name}
					</Link>
				</h2>
			</div>
			<Badge
				variant='light'
				color={getHealthBadgeColor(service.health)}
				radius='sm'
				size='sm'
				className={css.healthBadge}
			>
				{SERVICE_HEALTH_LABEL[service.health]}
			</Badge>
		</header>
	);
};
