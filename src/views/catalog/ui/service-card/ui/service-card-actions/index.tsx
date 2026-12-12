import type { FC } from 'react';
import { CATALOG_LABELS } from '@/views/catalog/constants';
import css from '../../index.module.css';

type ServiceCardActionsProps = {
	repoUrl?: string;
	pipelineUrl?: string;
	docsUrl?: string;
	ariaLabel: string;
};

export const ServiceCardActions: FC<ServiceCardActionsProps> = ({
	repoUrl,
	pipelineUrl,
	docsUrl,
	ariaLabel,
}) => {
	return (
		<nav className={css.actions} aria-label={ariaLabel}>
			{repoUrl && (
				<a
					className={css.actionLink}
					href={repoUrl}
					target='_blank'
					rel='noopener noreferrer'
				>
					{CATALOG_LABELS.repoLinkLabel}
				</a>
			)}
			{pipelineUrl && (
				<a
					className={css.actionLink}
					href={pipelineUrl}
					target='_blank'
					rel='noopener noreferrer'
				>
					{CATALOG_LABELS.pipelineLinkLabel}
				</a>
			)}
			{docsUrl && (
				<a
					className={css.actionLink}
					href={docsUrl}
					target='_blank'
					rel='noopener noreferrer'
				>
					{CATALOG_LABELS.docsLinkLabel}
				</a>
			)}
		</nav>
	);
};
