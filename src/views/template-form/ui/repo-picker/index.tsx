'use client';

import { Badge } from '@mantine/core';
import clsx from 'clsx';
import type { FC } from 'react';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { useIntegrationRepos } from '@/views/admin-integrations/hooks/use-integration-repos';
import { TEMPLATE_FORM_LABELS } from '@/views/template-form/constants';
import css from './index.module.css';

type RepoPickerProps = {
	integrationId: string;
	selectedOwner: string;
	selectedRepo: string;
	onSelect: (owner: string, repo: string) => void;
};

export const RepoPicker: FC<RepoPickerProps> = ({
	integrationId,
	selectedOwner,
	selectedRepo,
	onSelect,
}) => {
	const { data, isLoading, isError, refetch } = useIntegrationRepos(
		integrationId || undefined,
		integrationId.length > 0,
	);

	if (!integrationId) {
		return <p className={css.hint}>{TEMPLATE_FORM_LABELS.repo.pickerHint}</p>;
	}

	return (
		<ContentBuilder
			data={data}
			isLoading={isLoading}
			isError={isError}
			onRetry={refetch}
			emptyState={{
				title: TEMPLATE_FORM_LABELS.repo.pickerEmptyTitle,
				description: TEMPLATE_FORM_LABELS.repo.pickerEmptyDescription,
			}}
		>
			{(repos) => (
				<ul className={css.list}>
					{repos.map((repo) => {
						const [owner] = repo.fullName.split('/');
						const isSelected =
							selectedOwner === owner && selectedRepo === repo.name;

						return (
							<li key={repo.fullName}>
								<button
									type='button'
									className={clsx(css.item, isSelected && css.itemSelected)}
									onClick={() => onSelect(owner, repo.name)}
									disabled={!repo.isTemplate}
									aria-pressed={isSelected}
								>
									<span className={css.name}>{repo.fullName}</span>
									<Badge
										variant='light'
										color={repo.isTemplate ? 'mint' : 'gray'}
										radius='sm'
										size='sm'
									>
										{repo.isTemplate
											? TEMPLATE_FORM_LABELS.repo.templateBadge
											: TEMPLATE_FORM_LABELS.repo.notTemplateBadge}
									</Badge>
								</button>
							</li>
						);
					})}
				</ul>
			)}
		</ContentBuilder>
	);
};
