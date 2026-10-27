'use client';

import { Button } from '@mantine/core';
import Link from 'next/link';
import type { FC } from 'react';
import type { OrganizationType } from '@/entities/organization';
import { pageConfig } from '@/shared/config/page.config';
import { EmptyState } from '@/shared/ui/empty-state';
import { PageHeader } from '@/shared/ui/page-header';
import { ADMIN_ORGANIZATION_LABELS } from '@/views/admin-organization/constants';
import { OrganizationStructure } from '@/views/admin-organization/ui/organization-structure';
import css from './index.module.css';

type AdminOrganizationViewProps = {
	organization: OrganizationType | null;
};

export const AdminOrganizationView: FC<AdminOrganizationViewProps> = ({
	organization,
}) => {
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
							href={pageConfig.setupOrganization}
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

	return (
		<div className={css.root}>
			<PageHeader
				title={organization.name}
				description={organization.description || undefined}
			/>

			<OrganizationStructure organization={organization} />
		</div>
	);
};
