import type { FC } from 'react';
import { HOME_LABELS } from '@/views/home/constants';
import type { EnvironmentSummaryType } from '@/views/home/types';
import { EnvironmentRow } from '@/views/home/ui/environment-row';
import css from './index.module.css';

type EnvironmentsPanelProps = {
	environments: EnvironmentSummaryType[];
};

const TITLE_ID = 'home-environments-title';

export const EnvironmentsPanel: FC<EnvironmentsPanelProps> = ({
	environments,
}) => {
	return (
		<section className={css.panel} aria-labelledby={TITLE_ID}>
			<h2 id={TITLE_ID} className={css.panelTitle}>
				{HOME_LABELS.environmentsTitle}
			</h2>
			<ul className={css.list}>
				{environments.map((environment) => (
					<li key={environment.id}>
						<EnvironmentRow environment={environment} />
					</li>
				))}
			</ul>
		</section>
	);
};
