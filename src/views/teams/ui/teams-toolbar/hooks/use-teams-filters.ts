'use client';

import { useDebouncedCallback } from '@mantine/hooks';
import type { ChangeEvent } from 'react';
import { useState } from 'react';
import { useUpdateSearchParams } from '@/shared/hooks/use-update-search-params';
import {
	TEAMS_SEARCH_DEBOUNCE_MS,
	TEAMS_SEARCH_PARAM_KEYS,
} from '@/views/teams/ui/teams-toolbar/constants';

type TeamsFiltersStateType = {
	searchDraft: string;
	handleSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

export const useTeamsFilters = (): TeamsFiltersStateType => {
	const { searchParams, replace } = useUpdateSearchParams();
	const search = searchParams.get(TEAMS_SEARCH_PARAM_KEYS.search) ?? '';
	const [searchDraft, setSearchDraft] = useState(search);

	const commitSearch = useDebouncedCallback((value: string) => {
		replace({ [TEAMS_SEARCH_PARAM_KEYS.search]: value }, { resetPage: true });
	}, TEAMS_SEARCH_DEBOUNCE_MS);

	const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
		const value = event.currentTarget.value;
		setSearchDraft(value);
		commitSearch(value);
	};

	return { searchDraft, handleSearchChange };
};
