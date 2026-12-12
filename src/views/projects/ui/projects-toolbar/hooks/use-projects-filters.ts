'use client';

import { useDebouncedCallback } from '@mantine/hooks';
import type { ChangeEvent } from 'react';
import { useState } from 'react';
import type { TeamType } from '@/entities/team';
import { useUpdateSearchParams } from '@/shared/hooks/use-update-search-params';
import {
	PROJECTS_SEARCH_DEBOUNCE_MS,
	PROJECTS_SEARCH_PARAM_KEYS,
} from '@/views/projects/ui/projects-toolbar/constants';

type ProjectsFiltersStateType = {
	searchDraft: string;
	handleSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
	team: string;
	teamOptions: Array<{ value: string; label: string }>;
	setTeam: (value: string | null) => void;
};

export const useProjectsFilters = (
	teams: TeamType[],
): ProjectsFiltersStateType => {
	const { searchParams, replace } = useUpdateSearchParams();
	const search = searchParams.get(PROJECTS_SEARCH_PARAM_KEYS.search) ?? '';
	const team = searchParams.get(PROJECTS_SEARCH_PARAM_KEYS.team) ?? '';
	const [searchDraft, setSearchDraft] = useState(search);

	const commitSearch = useDebouncedCallback((value: string) => {
		replace(
			{ [PROJECTS_SEARCH_PARAM_KEYS.search]: value },
			{ resetPage: true },
		);
	}, PROJECTS_SEARCH_DEBOUNCE_MS);

	const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
		const value = event.currentTarget.value;
		setSearchDraft(value);
		commitSearch(value);
	};

	const teamOptions = teams.map((item) => ({
		value: item.id,
		label: item.name,
	}));

	return {
		searchDraft,
		handleSearchChange,
		team,
		teamOptions,
		setTeam: (value) =>
			replace(
				{ [PROJECTS_SEARCH_PARAM_KEYS.team]: value },
				{ resetPage: true },
			),
	};
};
