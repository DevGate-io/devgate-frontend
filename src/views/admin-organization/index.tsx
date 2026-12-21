'use client';

import { Button } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import type { OrganizationType } from '@/entities/organization';
import { pageConfig } from '@/shared/config/page.config';
import { EmptyState } from '@/shared/ui/empty-state';
import { PageHeader } from '@/shared/ui/page-header';
import { TableSkeleton } from '@/shared/ui/page-skeleton';
import { ADMIN_ORGANIZATION_LABELS } from '@/views/admin-organization/constants';
import { useSelectedOrganization } from '@/views/admin-organization/hooks/use-selected-organization';
import { OrganizationStructure } from '@/views/admin-organization/ui/organization-structure';
import css from './index.module.css';

type AdminOrganizationViewProps = {
	organizations: OrganizationType[];
};

export const AdminOrganizationView: FC<AdminOrganizationViewProps> = ({
	organizations,
}) => {
	const { organization, isReady } = useSelectedOrganization(organizations);

	if (!organization) {
		return (
			<div className={css.root}>
				<PageHeader title={ADMIN_ORGANIZATION_LABELS.title} />

				<EmptyState
					title={ADMIN_ORGANIZATION_LABELS.emptyTitle}
					description={ADMIN_ORGANIZATION_LABELS.emptyDescription}
					actions={
						<Button
							component={Link}
							href={pageConfig.onboarding.organization}
							radius='md'
							size='sm'
						>
							{ADMIN_ORGANIZATION_LABELS.setupLink}
						</Button>
					}
				/>
			</div>
		);
	}

	if (!isReady) {
		return <TableSkeleton rows={6} withToolbar={false} />;
	}

	return (
		<div className={css.root}>
			<PageHeader
				title={organization.name}
				description={organization.description || undefined}
			/>

			{/* Keyed by id so open modals reset when another organization is selected. */}
			<OrganizationStructure
				key={organization.id}
				organization={organization}
			/>
		</div>
	);
};
