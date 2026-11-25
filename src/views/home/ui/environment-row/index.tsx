import type { FC } from 'react';
import { ENVIRONMENT_STATUS_LABELS, HOME_LABELS } from '@/views/home/constants';
import type { EnvironmentSummaryType } from '@/views/home/types';
import { UptimeStrip } from '@/views/home/ui/uptime-strip';
import css from './index.module.css';

type EnvironmentRowProps = {
	environment: EnvironmentSummaryType;
	withCaptions: boolean;
};

export const EnvironmentRow: FC<EnvironmentRowProps> = ({
	environment,
	withCaptions,
}) => {
	const hasServices = environment.servicesCount > 0;

	return (
		<article className={css.root} data-tone={environment.tone}>
			<header className={css.head}>
				<h3 className={css.name}>
					<span className={css.dot} aria-hidden='true' />
					{environment.name}
				</h3>
				<p className={css.status}>
					<span className={css.pill}>
						{ENVIRONMENT_STATUS_LABELS[environment.tone]}
					</span>
					{hasServices && (
						<span className={css.healthy}>
							{HOME_LABELS.environmentHealthy(
								environment.healthyCount,
								environment.servicesCount,
							)}
						</span>
					)}
				</p>
			</header>
			<UptimeStrip ticks={environment.uptime} withCaptions={withCaptions} />
		</article>
	);
};
