'use client';

import { MultiSelect, Select, TextInput } from '@mantine/core';
import { type FC, useId } from 'react';
import {
	HEALTH_FILTER_OPTIONS,
	TOOLBAR_LABELS,
} from '@/views/catalog/ui/catalog-toolbar/constants';
import { useCatalogFilters } from '@/views/catalog/ui/catalog-toolbar/hooks/use-catalog-filters';
import css from './index.module.css';

type CatalogToolbarProps = {
	availableTags: string[];
};

export const CatalogToolbar: FC<CatalogToolbarProps> = ({ availableTags }) => {
	const filters = useCatalogFilters();
	const searchInputId = useId();
	const healthInputId = useId();
	const tagsInputId = useId();

	return (
		<search className={css.root}>
			<div className={css.search}>
				<label htmlFor={searchInputId} className={css.label}>
					{TOOLBAR_LABELS.search.label}
				</label>
				<TextInput
					id={searchInputId}
					placeholder={TOOLBAR_LABELS.search.placeholder}
					value={filters.searchDraft}
					onChange={filters.handleSearchChange}
					radius='md'
					size='sm'
				/>
			</div>

			<div className={css.health}>
				<label htmlFor={healthInputId} className={css.label}>
					{TOOLBAR_LABELS.health.label}
				</label>
				<Select
					id={healthInputId}
					placeholder={TOOLBAR_LABELS.health.placeholder}
					data={HEALTH_FILTER_OPTIONS}
					value={filters.health || null}
					onChange={filters.setHealth}
					radius='md'
					size='sm'
					clearable
				/>
			</div>

			<div className={css.tags}>
				<label htmlFor={tagsInputId} className={css.label}>
					{TOOLBAR_LABELS.tags.label}
				</label>
				<MultiSelect
					id={tagsInputId}
					placeholder={TOOLBAR_LABELS.tags.placeholder}
					data={availableTags}
					value={filters.tags}
					onChange={filters.setTags}
					radius='md'
					size='sm'
					clearable
					searchable
				/>
			</div>
		</search>
	);
};
