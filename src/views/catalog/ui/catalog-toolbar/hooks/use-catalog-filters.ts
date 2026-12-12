'use client';

import { useDebouncedCallback } from '@mantine/hooks';
import type { ChangeEvent } from 'react';
import { useState } from 'react';
import { useUpdateSearchParams } from '@/shared/hooks/use-update-search-params';
import { parseCsvParam } from '@/shared/lib/parse-csv-param';
import {
	SEARCH_DEBOUNCE_MS,
	SEARCH_PARAM_KEYS,
} from '@/views/catalog/ui/catalog-toolbar/constants';

type CatalogFiltersType = {
	searchDraft: string;
	handleSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
	health: string;
	tags: string[];
	setHealth: (value: string | null) => void;
	setTags: (values: string[]) => void;
};

export const useCatalogFilters = (): CatalogFiltersType => {
	const { searchParams, replace } = useUpdateSearchParams();
	const search = searchParams.get(SEARCH_PARAM_KEYS.search) ?? '';
	const health = searchParams.get(SEARCH_PARAM_KEYS.health) ?? '';
	const tags = parseCsvParam(searchParams.get(SEARCH_PARAM_KEYS.tags));
	const [searchDraft, setSearchDraft] = useState(search);

	const commitSearch = useDebouncedCallback((value: string) => {
		replace({ [SEARCH_PARAM_KEYS.search]: value }, { resetPage: true });
	}, SEARCH_DEBOUNCE_MS);

	const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
		const value = event.currentTarget.value;
		setSearchDraft(value);
		commitSearch(value);
	};

	return {
		searchDraft,
		handleSearchChange,
		health,
		tags,
		setHealth: (value) =>
			replace({ [SEARCH_PARAM_KEYS.health]: value }, { resetPage: true }),
		setTags: (values) =>
			replace({ [SEARCH_PARAM_KEYS.tags]: values }, { resetPage: true }),
	};
};
