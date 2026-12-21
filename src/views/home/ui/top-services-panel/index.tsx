import { ArrowUpRightIcon, PulseIcon } from '@phosphor-icons/react/ssr';
import Link from 'next/link';
import type { FC } from 'react';
import { pageConfig } from '@/shared/config/page.config';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { HOME_LABELS } from '@/views/home/constants';
import type { TopServiceType } from '@/views/home/types';
import { HomePanel } from '@/views/home/ui/home-panel';
import { ServiceUsageItem } from '@/views/home/ui/service-usage-item';
import css from './index.module.css';

type TopServicesPanelProps = {
	topServices: TopServiceType[];
	periodLabel: string;
};

const TITLE_ID = 'home-top-services-title';
const LINK_ICON_SIZE = 15;
const EMPTY_ICON_SIZE = 24;

export const TopServicesPanel: FC<TopServicesPanelProps> = ({
	topServices,
	periodLabel,
}) => {
	return (
		<HomePanel
			titleId={TITLE_ID}
			title={HOME_LABELS.topServicesTitle}
			subtitle={HOME_LABELS.topServicesSubtitle(periodLabel)}
			action={
				<Link className={css.link} href={pageConfig.catalog.list}>
					{HOME_LABELS.allServicesLink}
					<ArrowUpRightIcon
						size={LINK_ICON_SIZE}
						weight='light'
						aria-hidden='true'
					/>
				</Link>
			}
		>
			<ContentBuilder
				data={topServices}
				empty={
					<p className={css.empty}>
						<PulseIcon
							className={css.emptyIcon}
							size={EMPTY_ICON_SIZE}
							weight='light'
							aria-hidden='true'
						/>
						{HOME_LABELS.topServicesEmpty(periodLabel)}
					</p>
				}
			>
				{(items) => (
					<ul className={css.list}>
						{items.map((service) => (
							<li key={service.id}>
								<ServiceUsageItem service={service} periodLabel={periodLabel} />
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</HomePanel>
	);
};
