'use client';

import { Badge } from '@mantine/core';
import clsx from 'clsx';
import type { FC } from 'react';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { TEMPLATE_FORM_LABELS } from '@/views/template-form/constants';
import { useRepoPicker } from '@/views/template-form/ui/repo-picker/hooks/use-repo-picker';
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
	const { items, isLoading, isError, refetch, hasIntegration, handlers } =
		useRepoPicker({
			integrationId,
			selectedOwner,
			selectedRepo,
			onSelect,
		});

	if (!hasIntegration) {
		return <p className={css.hint}>{TEMPLATE_FORM_LABELS.repo.pickerHint}</p>;
	}

	return (
		<ContentBuilder
			data={items}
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
					{repos.map((repo) => (
						<li key={repo.fullName}>
							<button
								type='button'
								className={clsx(css.item, repo.isSelected && css.itemSelected)}
								onClick={() => handlers.select(repo.owner, repo.name)}
								disabled={!repo.isTemplate}
								aria-pressed={repo.isSelected}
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
					))}
				</ul>
			)}
		</ContentBuilder>
	);
};
