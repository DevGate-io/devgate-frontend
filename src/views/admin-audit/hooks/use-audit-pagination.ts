'use client';

import { useUpdateSearchParams } from '@/shared/hooks/use-update-search-params';
import { ADMIN_AUDIT_PARAM_KEYS } from '@/views/admin-audit/constants';

export const useAuditPagination = () => {
	const { searchParams, replace } = useUpdateSearchParams();
	const currentPage = Number(
		searchParams.get(ADMIN_AUDIT_PARAM_KEYS.page) ?? '1',
	);

	const handleChange = (page: number) => {
		replace({ [ADMIN_AUDIT_PARAM_KEYS.page]: String(page) });
	};

	return { currentPage, handleChange };
};
