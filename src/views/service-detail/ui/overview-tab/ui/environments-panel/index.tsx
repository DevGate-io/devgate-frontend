import type { FC } from 'react';
import type { ServiceType } from '@/entities/service';
import {
	ENVIRONMENT_LABEL,
	SERVICE_DETAIL_LABELS,
} from '@/views/service-detail/constants';
import css from '../../index.module.css';

type EnvironmentsPanelProps = {
	environments: ServiceType['environments'];
};

export const EnvironmentsPanel: FC<EnvironmentsPanelProps> = ({
	environments,
}) => {
	return (
		<article className={css.panel}>
			<h2 className={css.panelTitle}>
				{SERVICE_DETAIL_LABELS.environmentsTitle}
			</h2>
			<ul className={css.environments}>
				{environments.map((env) => (
					<li key={env.name} className={css.environmentRow}>
						<span className={css.environmentName}>
							{ENVIRONMENT_LABEL[env.name] ?? env.name}
						</span>
						{env.url ? (
							<a
								className={css.environmentLink}
								href={env.url}
								target='_blank'
								rel='noopener noreferrer'
							>
								{SERVICE_DETAIL_LABELS.openInEnv}
							</a>
						) : (
							<span className={css.environmentEmpty}>
								{SERVICE_DETAIL_LABELS.noEnvUrl}
							</span>
						)}
					</li>
				))}
			</ul>
		</article>
	);
};
