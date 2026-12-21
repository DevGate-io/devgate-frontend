'use client';

import { Group, Loader } from '@mantine/core';
import type { FC } from 'react';
import { ErrorState } from '@/shared/ui/error-state';
import { README_DOCS_LABELS } from '@/views/service-detail/ui/docs-tab/constants';
import { useDocsTab } from '@/views/service-detail/ui/docs-tab/hooks/use-docs-tab';
import { DocsTabHeader } from '@/views/service-detail/ui/docs-tab/ui/docs-tab-header';
import { DocsTabNotices } from '@/views/service-detail/ui/docs-tab/ui/docs-tab-notices';
import { GenerateModal } from '@/views/service-detail/ui/docs-tab/ui/generate-modal';
import { GenerationDetailModal } from '@/views/service-detail/ui/docs-tab/ui/generation-detail-modal';
import { GenerationHistory } from '@/views/service-detail/ui/docs-tab/ui/generation-history';
import { ReadmeViewer } from '@/views/service-detail/ui/docs-tab/ui/readme-viewer';
import { SettingsModal } from '@/views/service-detail/ui/docs-tab/ui/settings-modal';
import css from './index.module.css';

type DocsTabProps = {
	serviceId: string;
	docsUrl?: string;
	linkedGenerationId: string | null;
	onCloseLinkedGeneration: () => void;
};

export const DocsTab: FC<DocsTabProps> = ({
	serviceId,
	docsUrl,
	linkedGenerationId,
	onCloseLinkedGeneration,
}) => {
	const { state, handlers } = useDocsTab(
		serviceId,
		linkedGenerationId,
		onCloseLinkedGeneration,
	);

	if (state.isLoading) {
		return (
			<Group component='output'>
				<Loader size='sm' />
				{README_DOCS_LABELS.loading}
			</Group>
		);
	}

	if (state.isError || !state.settings) {
		return <ErrorState onRetry={state.refetch} />;
	}

	const settings = state.settings;

	return (
		<section className={css.root}>
			<DocsTabHeader
				enabled={settings.enabled}
				isAdmin={state.isAdmin}
				isGenerateDisabled={state.isGenerateDisabled}
				pendingReviews={state.pendingReviews}
				onOpenSettings={handlers.openSettings}
				onOpenGenerate={handlers.openGenerate}
			/>

			<DocsTabNotices
				configured={settings.configured}
				enabled={settings.enabled}
			/>

			<ReadmeViewer
				current={state.current}
				settings={settings}
				docsUrl={docsUrl}
			/>
			<GenerationHistory
				key={serviceId}
				serviceId={serviceId}
				onOpen={handlers.openGeneration}
			/>

			{state.settingsOpen && (
				<SettingsModal
					opened={state.settingsOpen}
					serviceId={serviceId}
					settings={settings}
					templates={state.templates}
					providers={state.providers}
					integrations={state.integrations}
					onClose={handlers.closeSettings}
				/>
			)}
			{state.generateOpen && (
				<GenerateModal
					serviceProvider={settings.provider}
					serviceModel={settings.model ?? null}
					opened={state.generateOpen}
					serviceId={serviceId}
					templates={state.templates}
					providers={state.providers}
					isAdmin={state.isAdmin}
					onClose={handlers.closeGenerate}
				/>
			)}
			<GenerationDetailModal
				serviceId={serviceId}
				generationId={state.generationId}
				isAdmin={state.isAdmin}
				isReviewer={state.isReviewer}
				userId={state.session.data?.id}
				onClose={handlers.closeGeneration}
			/>
		</section>
	);
};
