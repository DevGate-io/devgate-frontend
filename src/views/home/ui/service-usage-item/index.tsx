import Link from 'next/link';
import type { FC } from 'react';
import { pageConfig } from '@/shared/config/page.config';
import { HOME_LABELS } from '@/views/home/constants';
import { formatCount } from '@/views/home/lib/format-count';
import { healthToTone } from '@/views/home/lib/get-health-color';
import type { TopServiceType } from '@/views/home/types';
import css from './index.module.css';

type ServiceUsageItemProps = {
	service: TopServiceType;
	periodLabel: string;
};

export const ServiceUsageItem: FC<ServiceUsageItemProps> = ({
	service,
	periodLabel,
}) => {
	return (
		<article className={css.root} data-tone={healthToTone(service.health)}>
			<span className={css.chip} aria-hidden='true'>
				{service.initials}
			</span>
			<div className={css.text}>
				<Link
					className={css.name}
					href={pageConfig.catalog.service(service.id)}
				>
					{service.name}
				</Link>
				<Link
					className={css.owner}
					href={pageConfig.teams.team(service.ownerTeamId)}
				>
					{service.ownerTeamName}
				</Link>
			</div>
			<span className={css.bar} aria-hidden='true'>
				<span
					className={css.barFill}
					style={{ inlineSize: `${service.usagePercent}%` }}
				/>
			</span>
			<span className={css.count} aria-hidden='true'>
				{formatCount(service.activity)}
			</span>
			<span className={css.srOnly}>
				{HOME_LABELS.serviceActivity(service.activity, periodLabel)}
			</span>
		</article>
	);
};
