'use client';

import { Pagination } from '@mantine/core';
import type { FC } from 'react';
import { ADMIN_AUDIT_LABELS } from '@/views/admin-audit/constants';
import { useAuditPagination } from '@/views/admin-audit/hooks/use-audit-pagination';
import css from './index.module.css';

type AuditPaginationProps = {
	totalPages: number;
};

export const AuditPagination: FC<AuditPaginationProps> = ({ totalPages }) => {
	const { currentPage, handleChange } = useAuditPagination();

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
