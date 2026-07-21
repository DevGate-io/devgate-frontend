'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { PROJECTS_SEARCH_PARAM_KEYS } from '@/views/projects/ui/projects-toolbar/constants';

type ProjectsFiltersStateType = {
	search: string;
	team: string;
	setSearch: (value: string) => void;
	setTeam: (value: string | null) => void;
};

export const useProjectsFilters = (): ProjectsFiltersStateType => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const search = searchParams.get(PROJECTS_SEARCH_PARAM_KEYS.search) ?? '';
	const team = searchParams.get(PROJECTS_SEARCH_PARAM_KEYS.team) ?? '';

	const updateParam = (key: string, value: string | null) => {
		const next = new URLSearchParams(searchParams);
		if (value && value.length > 0) {
			next.set(key, value);
		} else {
			next.delete(key);
		}
		const query = next.toString();
		router.replace(query ? `${pathname}?${query}` : pathname);
	};

	return {
		search,
		team,
		setSearch: (value) => updateParam(PROJECTS_SEARCH_PARAM_KEYS.search, value),
		setTeam: (value) => updateParam(PROJECTS_SEARCH_PARAM_KEYS.team, value),
	};
};
