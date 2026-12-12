'use client';

import { Button, MultiSelect, TextInput } from '@mantine/core';
import { type FC, useId } from 'react';
import {
	ACTION_OPTIONS,
	ADMIN_AUDIT_LABELS,
} from '@/views/admin-audit/constants';
import { useAuditFilters } from '@/views/admin-audit/hooks/use-audit-filters';
import css from './index.module.css';

type ActorOptionType = { value: string; label: string };

type AuditToolbarProps = {
	actorOptions: ActorOptionType[];
};

export const AuditToolbar: FC<AuditToolbarProps> = ({ actorOptions }) => {
	const actionId = useId();
	const actorId = useId();
	const fromId = useId();
	const toId = useId();
	const { filters, handlers } = useAuditFilters();

	return (
		<search className={css.root}>
			<div className={css.field}>
				<label htmlFor={actionId} className={css.label}>
					{ADMIN_AUDIT_LABELS.filterAction}
				</label>
				<MultiSelect
					id={actionId}
					placeholder={ADMIN_AUDIT_LABELS.allActions}
					data={ACTION_OPTIONS}
					value={filters.action}
					onChange={handlers.handleActionChange}
					radius='md'
					size='sm'
					clearable
					searchable
				/>
			</div>

			<div className={css.field}>
				<label htmlFor={actorId} className={css.label}>
					{ADMIN_AUDIT_LABELS.filterActor}
				</label>
				<MultiSelect
					id={actorId}
					placeholder={ADMIN_AUDIT_LABELS.allActors}
					data={actorOptions}
					value={filters.actor}
					onChange={handlers.handleActorChange}
					radius='md'
					size='sm'
					clearable
					searchable
				/>
			</div>

			<div className={css.field}>
				<label htmlFor={fromId} className={css.label}>
					{ADMIN_AUDIT_LABELS.filterFrom}
				</label>
				<TextInput
					id={fromId}
					type='date'
					value={filters.from}
					onChange={(event) =>
						handlers.handleFromChange(event.currentTarget.value)
					}
					radius='md'
					size='sm'
				/>
			</div>

			<div className={css.field}>
				<label htmlFor={toId} className={css.label}>
					{ADMIN_AUDIT_LABELS.filterTo}
				</label>
				<TextInput
					id={toId}
					type='date'
					value={filters.to}
					onChange={(event) =>
						handlers.handleToChange(event.currentTarget.value)
					}
					radius='md'
					size='sm'
				/>
			</div>

			{filters.hasFilters && (
				<Button
					type='button'
					variant='subtle'
					size='sm'
					onClick={handlers.handleReset}
					className={css.reset}
				>
					{ADMIN_AUDIT_LABELS.resetFilters}
				</Button>
			)}
		</search>
	);
};
