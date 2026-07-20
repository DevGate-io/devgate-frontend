'use client';

import { Badge, Button, Modal } from '@mantine/core';
import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { ADMIN_INTEGRATIONS_MODAL_LABELS } from '@/views/admin-integrations/constants';
import { useIntegrationRepos } from '@/views/admin-integrations/hooks/use-integration-repos';
import { formatRelativeTime } from '@/views/admin-integrations/lib/format-relative-time';
import css from './index.module.css';

type IntegrationReposModalProps = {
	opened: boolean;
	onClose: () => void;
	integration: IntegrationType | null;
};

export const IntegrationReposModal: FC<IntegrationReposModalProps> = ({
	opened,
	onClose,
	integration,
}) => {
	const { data, isLoading, isError, refetch } = useIntegrationRepos(
		integration?.id,
		opened,
	);

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={ADMIN_INTEGRATIONS_MODAL_LABELS.reposTitle}
			radius='xl'
			size='lg'
		>
			<ContentBuilder
				data={data}
				isLoading={isLoading}
				isError={isError}
				onRetry={refetch}
				emptyState={{
					title: ADMIN_INTEGRATIONS_MODAL_LABELS.reposEmptyTitle,
					description: ADMIN_INTEGRATIONS_MODAL_LABELS.reposEmptyDescription,
				}}
			>
				{(repos) => (
					<ul className={css.list}>
						{repos.map((repo) => (
							<li key={repo.fullName} className={css.item}>
								<div className={css.itemHead}>
									<a
										className={css.name}
										href={repo.htmlUrl}
										target='_blank'
										rel='noopener noreferrer'
									>
										{repo.fullName}
									</a>
									<Badge
										variant='light'
										color={repo.private ? 'gray' : 'mint'}
										radius='sm'
										size='sm'
									>
										{repo.private
											? ADMIN_INTEGRATIONS_MODAL_LABELS.reposPrivateLabel
											: ADMIN_INTEGRATIONS_MODAL_LABELS.reposPublicLabel}
									</Badge>
								</div>

								{repo.description && (
									<p className={css.description}>{repo.description}</p>
								)}

								<dl className={css.meta}>
									<div className={css.metaItem}>
										<dt className={css.metaLabel}>
											{ADMIN_INTEGRATIONS_MODAL_LABELS.reposDefaultBranchLabel}
										</dt>
										<dd className={css.metaValue}>{repo.defaultBranch}</dd>
									</div>

									{repo.updatedAt && (
										<div className={css.metaItem}>
											<dt className={css.metaLabel}>
												{ADMIN_INTEGRATIONS_MODAL_LABELS.reposUpdatedLabel}
											</dt>
											<dd className={css.metaValue}>
												<time dateTime={repo.updatedAt}>
													{formatRelativeTime(repo.updatedAt)}
												</time>
											</dd>
										</div>
									)}
								</dl>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>

			<div className={css.actions}>
				<Button variant='default' onClick={onClose} radius='md' size='sm'>
					{ADMIN_INTEGRATIONS_MODAL_LABELS.close}
				</Button>
			</div>
		</Modal>
	);
};
