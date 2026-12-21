'use client';

import { Menu } from '@mantine/core';
import { CaretDownIcon } from '@phosphor-icons/react';
import Link from 'next/link';
import { ORGANIZATION_SWITCHER_LABELS } from '@/features/organization-switcher/constants';
import { useOrganizationSwitcher } from '@/features/organization-switcher/hooks/use-organization-switcher';
import { getOrganizationInitials } from '@/features/organization-switcher/lib/get-organization-initials';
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
					<span className={css.avatar} aria-hidden='true'>
						{getOrganizationInitials(triggerLabel)}
					</span>
					<span className={css.label}>{triggerLabel}</span>
					<CaretDownIcon
						className={css.chevron}
						size={16}
						weight='light'
						aria-hidden
					/>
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
						<Menu.Item component={Link} href={pageConfig.admin.organization}>
							{ORGANIZATION_SWITCHER_LABELS.manage}
						</Menu.Item>
						<Menu.Item component={Link} href={pageConfig.admin.organizationNew}>
							{ORGANIZATION_SWITCHER_LABELS.create}
						</Menu.Item>
					</>
				)}
			</Menu.Dropdown>
		</Menu>
	);
};
