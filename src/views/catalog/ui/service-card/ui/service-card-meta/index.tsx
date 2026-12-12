import type { FC } from 'react';
import type { ServiceType } from '@/entities/service';
import { CATALOG_LABELS } from '@/views/catalog/constants';
import css from '../../index.module.css';

type ServiceCardMetaProps = {
	service: ServiceType;
};

export const ServiceCardMeta: FC<ServiceCardMetaProps> = ({ service }) => {
	return (
		<dl className={css.meta}>
			{service.language && (
				<div className={css.metaItem}>
					<dt className={css.metaLabel}>{CATALOG_LABELS.metaLang}</dt>
					<dd className={css.metaValue}>{service.language}</dd>
				</div>
			)}
			<div className={css.metaItem}>
				<dt className={css.metaLabel}>{CATALOG_LABELS.metaOwner}</dt>
				<dd className={css.metaValue}>{service.ownerTeamId}</dd>
			</div>
			{service.slo && (
				<div className={css.metaItem}>
					<dt className={css.metaLabel}>{CATALOG_LABELS.metaSlo}</dt>
					<dd className={css.metaValue}>{service.slo.availability}%</dd>
				</div>
			)}
		</dl>
	);
};
