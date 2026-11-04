'use client';

import { Tabs } from '@mantine/core';
import type { FC } from 'react';
import { EmptyState } from '@/shared/ui/empty-state';
import { ErrorState } from '@/shared/ui/error-state';
import { PageHeader } from '@/shared/ui/page-header';
import { ADMIN_README_LABELS } from '@/views/admin-readme/constants';
import { useReadmeAdmin } from '@/views/admin-readme/hooks/use-readme-admin';
import { ProvidersPanel } from '@/views/admin-readme/ui/providers-panel';
import { PushEventsPanel } from '@/views/admin-readme/ui/push-events-panel';
import { TemplatesPanel } from '@/views/admin-readme/ui/templates-panel';
import css from './index.module.css';

export const AdminReadmeView: FC = () => {
	const admin = useReadmeAdmin();

	if (admin.session.isLoading) {
		return <p className={css.loading}>{ADMIN_README_LABELS.common.loading}</p>;
	}

	if (!admin.isAdmin) {
		return (
			<EmptyState
				title={ADMIN_README_LABELS.common.adminOnlyTitle}
				description={ADMIN_README_LABELS.common.adminOnlyDescription}
			/>
		);
	}

	if (admin.isError) {
		return <ErrorState onRetry={admin.refetch} />;
	}

	if (admin.isLoading) {
		return <p className={css.loading}>{ADMIN_README_LABELS.common.loading}</p>;
	}

	return (
		<section className={css.root}>
			<PageHeader
				title={ADMIN_README_LABELS.title}
				description={ADMIN_README_LABELS.description}
			/>

			<Tabs defaultValue='templates' keepMounted={false}>
				<Tabs.List>
					<Tabs.Tab value='templates'>
						{ADMIN_README_LABELS.tabs.templates}
					</Tabs.Tab>
					<Tabs.Tab value='providers'>
						{ADMIN_README_LABELS.tabs.providers}
					</Tabs.Tab>
					<Tabs.Tab value='push-events'>
						{ADMIN_README_LABELS.tabs.pushEvents}
					</Tabs.Tab>
				</Tabs.List>

				<Tabs.Panel value='templates' pt='md'>
					<TemplatesPanel templates={admin.templates} />
				</Tabs.Panel>
				<Tabs.Panel value='providers' pt='md'>
					<ProvidersPanel providers={admin.providers} />
				</Tabs.Panel>
				<Tabs.Panel value='push-events' pt='md'>
					<PushEventsPanel events={admin.pushEvents} />
				</Tabs.Panel>
			</Tabs>
		</section>
	);
};
