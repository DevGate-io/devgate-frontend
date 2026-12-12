'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export type SearchParamValueType = string | string[] | null;

type ReplaceOptionsType = {
	resetPage?: boolean;
	pageKey?: string;
};

export const useUpdateSearchParams = () => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const replace = (
		updates: Record<string, SearchParamValueType>,
		options?: ReplaceOptionsType,
	) => {
		const next = new URLSearchParams(searchParams);

		for (const [key, value] of Object.entries(updates)) {
			if (Array.isArray(value)) {
				if (value.length > 0) {
					next.set(key, value.join(','));
				} else {
					next.delete(key);
				}
			} else if (value && value.length > 0) {
				next.set(key, value);
			} else {
				next.delete(key);
			}
		}

		if (options?.resetPage) {
			next.delete(options.pageKey ?? 'page');
		}

		const query = next.toString();
		router.replace(query ? `${pathname}?${query}` : pathname);
	};

	const reset = () => {
		router.replace(pathname);
	};

	return { searchParams, replace, reset };
};
