import type { FC } from 'react';
import { HOME_LABELS } from '@/views/home/constants';
import type { EnvironmentSummaryType } from '@/views/home/types';
import { EnvironmentRow } from '@/views/home/ui/environment-row';
import { HomePanel } from '@/views/home/ui/home-panel';
import { UptimeLegend } from '@/views/home/ui/uptime-legend';
import css from './index.module.css';

type EnvironmentsPanelProps = {
	environments: EnvironmentSummaryType[];
};

const TITLE_ID = 'home-environments-title';

export const EnvironmentsPanel: FC<EnvironmentsPanelProps> = ({
	environments,
}) => {
	const lastIndex = environments.length - 1;

	return (
		<HomePanel
			titleId={TITLE_ID}
			title={HOME_LABELS.environmentsTitle}
			subtitle={HOME_LABELS.environmentsSubtitle}
		>
			<ul className={css.list}>
				{environments.map((environment, index) => (
					<li key={environment.id} className={css.item}>
						<EnvironmentRow
							environment={environment}
							withCaptions={index === lastIndex}
						/>
					</li>
				))}
			</ul>
			<UptimeLegend />
		</HomePanel>
	);
};
