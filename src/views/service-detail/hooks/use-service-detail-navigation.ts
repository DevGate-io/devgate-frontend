'use client';

import { useSearchParams } from 'next/navigation';
import { CATALOG_SERVICE_PARAMS } from '@/shared/config/page.config';
import { SERVICE_DETAIL_TABS } from '@/views/service-detail/constants';

const GENERATION_ID_PATTERN = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

export const useServiceDetailNavigation = () => {
	const searchParams = useSearchParams();
	const requestedTab = searchParams.get(CATALOG_SERVICE_PARAMS.tab);
	const tab =
		Object.values(SERVICE_DETAIL_TABS).find(
			(value) => value === requestedTab,
		) ?? SERVICE_DETAIL_TABS.overview;
	const requestedGeneration = searchParams.get(
		CATALOG_SERVICE_PARAMS.generation,
	);
	const generationId =
		tab === SERVICE_DETAIL_TABS.docs &&
		requestedGeneration &&
		GENERATION_ID_PATTERN.test(requestedGeneration)
			? requestedGeneration
			: null;

	const handleTabChange = (next: string | null) => {
		const url = new URL(window.location.href);
		if (!next || next === SERVICE_DETAIL_TABS.overview) {
			url.searchParams.delete(CATALOG_SERVICE_PARAMS.tab);
		} else {
			url.searchParams.set(CATALOG_SERVICE_PARAMS.tab, next);
		}
		url.searchParams.delete(CATALOG_SERVICE_PARAMS.generation);
		window.history.replaceState(null, '', url);
	};

	return {
		tab,
		generationId,
		handleTabChange,
		handleCloseGeneration: () => handleTabChange(SERVICE_DETAIL_TABS.docs),
	};
};
