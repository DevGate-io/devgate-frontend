'use client';

import { Pagination } from '@mantine/core';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { FC } from 'react';
import {
	ADMIN_AUDIT_LABELS,
	ADMIN_AUDIT_PARAM_KEYS,
} from '@/views/admin-audit/constants';
import css from './index.module.css';

type AuditPaginationProps = {
	totalPages: number;
};

export const AuditPagination: FC<AuditPaginationProps> = ({ totalPages }) => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const currentPage = Number(
		searchParams.get(ADMIN_AUDIT_PARAM_KEYS.page) ?? '1',
	);

	const handleChange = (page: number) => {
		const next = new URLSearchParams(searchParams);
		next.set(ADMIN_AUDIT_PARAM_KEYS.page, String(page));
		router.replace(`${pathname}?${next.toString()}`);
	};

	if (totalPages <= 1) {
		return null;
	}

	return (
		<nav className={css.root} aria-label={ADMIN_AUDIT_LABELS.paginationLabel}>
			<Pagination
				total={totalPages}
				value={currentPage}
				onChange={handleChange}
				radius='md'
				color='lavender'
			/>
		</nav>
	);
};
