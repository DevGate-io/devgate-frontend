'use client';

import type { FC } from 'react';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import css from '../../index.module.css';

type DocsTabNoticesProps = {
	configured: boolean;
	enabled: boolean;
};

export const DocsTabNotices: FC<DocsTabNoticesProps> = ({
	configured,
	enabled,
}) => {
	return (
		<>
			{!configured && (
				<p className={css.notice}>{README_DOCS_LABELS.notConfigured}</p>
			)}
			{configured && !enabled && (
				<p className={css.notice}>{README_DOCS_LABELS.disabled}</p>
			)}
		</>
	);
};
