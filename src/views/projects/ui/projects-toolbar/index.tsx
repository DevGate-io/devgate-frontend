'use client';

import { Select, TextInput } from '@mantine/core';
import { type FC, useId } from 'react';
import type { TeamType } from '@/entities/team';
import { PROJECTS_TOOLBAR_LABELS } from '@/views/projects/ui/projects-toolbar/constants';
import { useProjectsFilters } from '@/views/projects/ui/projects-toolbar/hooks/use-projects-filters';
import css from './index.module.css';

type ProjectsToolbarProps = {
	teams: TeamType[];
};

export const ProjectsToolbar: FC<ProjectsToolbarProps> = ({ teams }) => {
	const filters = useProjectsFilters(teams);
	const searchInputId = useId();
	const teamInputId = useId();

	return (
		<search className={css.root}>
			<div className={css.search}>
				<label htmlFor={searchInputId} className={css.label}>
					{PROJECTS_TOOLBAR_LABELS.search.label}
				</label>
				<TextInput
					id={searchInputId}
					placeholder={PROJECTS_TOOLBAR_LABELS.search.placeholder}
					value={filters.searchDraft}
					onChange={filters.handleSearchChange}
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
					data={filters.teamOptions}
					value={filters.team || null}
					onChange={filters.setTeam}
					radius='md'
					size='sm'
					clearable
					searchable
				/>
			</div>
		</search>
	);
};
