'use client';

import { TextInput } from '@mantine/core';
import { type FC, useId } from 'react';
import { TEAMS_TOOLBAR_LABELS } from '@/views/teams/ui/teams-toolbar/constants';
import { useTeamsFilters } from '@/views/teams/ui/teams-toolbar/hooks/use-teams-filters';
import css from './index.module.css';

export const TeamsToolbar: FC = () => {
	const filters = useTeamsFilters();
	const searchInputId = useId();

	return (
		<search className={css.root}>
			<div className={css.search}>
				<label htmlFor={searchInputId} className={css.label}>
					{TEAMS_TOOLBAR_LABELS.search.label}
				</label>
				<TextInput
					id={searchInputId}
					placeholder={TEAMS_TOOLBAR_LABELS.search.placeholder}
					value={filters.searchDraft}
					onChange={filters.handleSearchChange}
					radius='md'
					size='sm'
				/>
			</div>
		</search>
	);
};
