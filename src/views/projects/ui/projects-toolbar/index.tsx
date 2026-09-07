'use client';

import { Select, TextInput } from '@mantine/core';
import { useDebouncedCallback } from '@mantine/hooks';
import { type ChangeEvent, type FC, useId, useState } from 'react';
import type { TeamType } from '@/entities/team';
import {
	PROJECTS_SEARCH_DEBOUNCE_MS,
	PROJECTS_TOOLBAR_LABELS,
} from '@/views/projects/ui/projects-toolbar/constants';
import { useProjectsFilters } from '@/views/projects/ui/projects-toolbar/hooks/use-projects-filters';
import css from './index.module.css';

type ProjectsToolbarProps = {
	teams: TeamType[];
};

export const ProjectsToolbar: FC<ProjectsToolbarProps> = ({ teams }) => {
	const filters = useProjectsFilters();
	const searchInputId = useId();
	const teamInputId = useId();
	const [searchDraft, setSearchDraft] = useState(filters.search);

	const commitSearch = useDebouncedCallback((value: string) => {
		filters.setSearch(value);
	}, PROJECTS_SEARCH_DEBOUNCE_MS);

	const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
		const value = event.currentTarget.value;
		setSearchDraft(value);
		commitSearch(value);
	};

	const handleTeamChange = (value: string | null) => {
		filters.setTeam(value);
	};

	const teamOptions = teams.map((team) => ({
		value: team.id,
		label: team.name,
	}));

	return (
		<search className={css.root}>
			<div className={css.search}>
				<label htmlFor={searchInputId} className={css.label}>
					{PROJECTS_TOOLBAR_LABELS.search.label}
				</label>
				<TextInput
					id={searchInputId}
					placeholder={PROJECTS_TOOLBAR_LABELS.search.placeholder}
					value={searchDraft}
					onChange={handleSearchChange}
					radius='md'
					size='sm'
				/>
			</div>

			<div className={css.team}>
				<label htmlFor={teamInputId} className={css.label}>
					{PROJECTS_TOOLBAR_LABELS.team.label}
				</label>
				<Select
					id={teamInputId}
					placeholder={PROJECTS_TOOLBAR_LABELS.team.placeholder}
					data={teamOptions}
					value={filters.team || null}
					onChange={handleTeamChange}
					radius='md'
					size='sm'
					clearable
					searchable
				/>
			</div>
		</search>
	);
};
