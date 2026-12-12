'use client';

import { useEffect, useState } from 'react';
import { README_GENERATIONS_PAGE_SIZE } from '@/shared/api/readme/get-readme-generations';
import { useReadmeGenerations } from '@/views/service-detail/ui/docs-tab/hooks/use-readme-generations';

export const useGenerationHistory = (serviceId: string) => {
	const [page, setPage] = useState(1);
	const query = useReadmeGenerations(serviceId, page);
	const totalPages = Math.max(
		1,
		Math.ceil((query.data?.total ?? 0) / README_GENERATIONS_PAGE_SIZE),
	);

	useEffect(() => {
		if (page > totalPages) {
			setPage(totalPages);
		}
	}, [page, totalPages]);

	return {
		items: query.data?.items,
		isLoading: query.isLoading,
		isError: query.isError,
		refetch: () => {
			void query.refetch();
		},
		page: Math.min(page, totalPages),
		totalPages,
		setPage,
	};
};
