'use client';

import { Badge, Button, Group, Loader } from '@mantine/core';
import { IconRefresh, IconSettings } from '@tabler/icons-react';
import type { FC } from 'react';
import { useState } from 'react';
import { ErrorState } from '@/shared/ui/error-state';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import { useReadmeDocs } from '@/views/service-detail/ui/docs-tab/hooks/use-readme-docs';
import { GenerateModal } from '@/views/service-detail/ui/docs-tab/ui/generate-modal';
import { GenerationDetailModal } from '@/views/service-detail/ui/docs-tab/ui/generation-detail-modal';
import { GenerationHistory } from '@/views/service-detail/ui/docs-tab/ui/generation-history';
import { ReadmeViewer } from '@/views/service-detail/ui/docs-tab/ui/readme-viewer';
import { SettingsModal } from '@/views/service-detail/ui/docs-tab/ui/settings-modal';
import css from './index.module.css';

type DocsTabProps = {
	serviceId: string;
	docsUrl?: string;
};

export const DocsTab: FC<DocsTabProps> = ({ serviceId, docsUrl }) => {
	const docs = useReadmeDocs(serviceId);
	const [settingsOpen, setSettingsOpen] = useState(false);
	const [generateOpen, setGenerateOpen] = useState(false);
	const [generationId, setGenerationId] = useState<string | null>(null);

	if (docs.isLoading) {
		return (
			<Group component='output'>
				<Loader size='sm' />
				{README_DOCS_LABELS.loading}
			</Group>
		);
	}

	if (docs.isError || !docs.settings) {
		return <ErrorState onRetry={docs.refetch} />;
	}

	const settings = docs.settings;
	const pendingReviews = docs.generations.filter(
		(generation) => generation.reviewStatus === 'pending',
	).length;

	return (
		<section className={css.root}>
			<header className={css.header}>
				<div>
					<h2 className={css.title}>{README_DOCS_LABELS.title}</h2>
					<p className={css.description}>{README_DOCS_LABELS.description}</p>
				</div>
				<Group gap={8}>
					<Badge
						variant='light'
						color={settings.enabled ? 'mint' : 'gray'}
						radius='sm'
					>
						{settings.enabled
							? README_DOCS_LABELS.enabled
							: README_DOCS_LABELS.disabled}
					</Badge>
					{pendingReviews > 0 && (
						<Badge variant='light' color='yellow' radius='sm'>
							{README_DOCS_LABELS.reviewPendingCount}: {pendingReviews}
						</Badge>
					)}
					{docs.isAdmin && (
						<Button
							variant='light'
							leftSection={<IconSettings size={16} />}
							onClick={() => setSettingsOpen(true)}
						>
							{README_DOCS_LABELS.configure}
						</Button>
					)}
					<Button
						leftSection={<IconRefresh size={16} />}
						disabled={
							!settings.configured || (!settings.enabled && !docs.isAdmin)
						}
						onClick={() => setGenerateOpen(true)}
					>
						{README_DOCS_LABELS.generate}
					</Button>
				</Group>
			</header>

			{!settings.configured && (
				<p className={css.notice}>{README_DOCS_LABELS.notConfigured}</p>
			)}
			{settings.configured && !settings.enabled && (
				<p className={css.notice}>{README_DOCS_LABELS.disabled}</p>
			)}

			<ReadmeViewer
				current={docs.current}
				settings={settings}
				docsUrl={docsUrl}
			/>
			<GenerationHistory
				key={serviceId}
				serviceId={serviceId}
				onOpen={setGenerationId}
			/>

			{settingsOpen && (
				<SettingsModal
					opened={settingsOpen}
					serviceId={serviceId}
					settings={settings}
					templates={docs.templates}
					providers={docs.providers}
					integrations={docs.integrations}
					onClose={() => setSettingsOpen(false)}
				/>
			)}
			{generateOpen && (
				<GenerateModal
					serviceProvider={settings.provider}
					serviceModel={settings.model ?? null}
					opened={generateOpen}
					serviceId={serviceId}
					templates={docs.templates}
					providers={docs.providers}
					isAdmin={docs.isAdmin}
					onClose={() => setGenerateOpen(false)}
				/>
			)}
			<GenerationDetailModal
				serviceId={serviceId}
				generationId={generationId}
				isAdmin={docs.isAdmin}
				isReviewer={docs.isReviewer}
				userId={docs.session.data?.id}
				onClose={() => setGenerationId(null)}
			/>
		</section>
	);
};
