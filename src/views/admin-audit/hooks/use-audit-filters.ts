'use client';

import { useUpdateSearchParams } from '@/shared/hooks/use-update-search-params';
import { parseCsvParam } from '@/shared/lib/parse-csv-param';
import { ADMIN_AUDIT_PARAM_KEYS } from '@/views/admin-audit/constants';

export const useAuditFilters = () => {
	const { searchParams, replace, reset } = useUpdateSearchParams();

	const action = parseCsvParam(searchParams.get(ADMIN_AUDIT_PARAM_KEYS.action));
	const actor = parseCsvParam(searchParams.get(ADMIN_AUDIT_PARAM_KEYS.actor));
	const from = searchParams.get(ADMIN_AUDIT_PARAM_KEYS.from) ?? '';
	const to = searchParams.get(ADMIN_AUDIT_PARAM_KEYS.to) ?? '';

	const update = (key: string, value: string | string[]) => {
		replace(
			{ [key]: value },
			{ resetPage: true, pageKey: ADMIN_AUDIT_PARAM_KEYS.page },
		);
	};

	const handleActionChange = (value: string[]) =>
		update(ADMIN_AUDIT_PARAM_KEYS.action, value);
	const handleActorChange = (value: string[]) =>
		update(ADMIN_AUDIT_PARAM_KEYS.actor, value);
	const handleFromChange = (value: string) =>
		update(ADMIN_AUDIT_PARAM_KEYS.from, value);
	const handleToChange = (value: string) =>
		update(ADMIN_AUDIT_PARAM_KEYS.to, value);

	const hasFilters =
		action.length > 0 || actor.length > 0 || from.length > 0 || to.length > 0;

	return {
		filters: { action, actor, from, to, hasFilters },
		handlers: {
			handleActionChange,
			handleActorChange,
			handleFromChange,
			handleToChange,
			handleReset: reset,
		},
	};
};
