'use client';

import { Menu } from '@mantine/core';
import Link from 'next/link';
import { ORGANIZATION_SWITCHER_LABELS } from '@/features/organization-switcher/constants';
import { useOrganizationSwitcher } from '@/features/organization-switcher/hooks/use-organization-switcher';
import { ChevronDownIcon } from '@/features/organization-switcher/icons/chevron-down-icon';
import { OrganizationItems } from '@/features/organization-switcher/ui/organization-items';
import { pageConfig } from '@/shared/config/page.config';
import css from './index.module.css';

export const OrganizationSwitcher = () => {
	const { organizations, selected, handlers, state } =
		useOrganizationSwitcher();

	const triggerLabel =
		selected?.name ?? ORGANIZATION_SWITCHER_LABELS.placeholder;

	return (
		<Menu position='bottom-start' shadow='md' width={260}>
			<Menu.Target>
				<button
					type='button'
					className={css.root}
					title={triggerLabel}
					aria-label={ORGANIZATION_SWITCHER_LABELS.trigger(triggerLabel)}
				>
					<span className={css.label}>{triggerLabel}</span>
					<span className={css.chevron}>
						<ChevronDownIcon />
					</span>
				</button>
			</Menu.Target>

			<Menu.Dropdown>
				<Menu.Label>{ORGANIZATION_SWITCHER_LABELS.listTitle}</Menu.Label>
				<OrganizationItems
					organizations={organizations}
					selectedId={selected?.id ?? null}
					isLoaded={state.isLoaded}
					isError={state.isError}
					onSelect={handlers.handleSelect}
				/>

				{state.isAdmin && (
					<>
						<Menu.Divider />
						<Menu.Item component={Link} href={pageConfig.adminOrganization}>
							{ORGANIZATION_SWITCHER_LABELS.manage}
						</Menu.Item>
						<Menu.Item component={Link} href={pageConfig.adminOrganizationNew}>
							{ORGANIZATION_SWITCHER_LABELS.create}
						</Menu.Item>
					</>
				)}
			</Menu.Dropdown>
		</Menu>
	);
};
