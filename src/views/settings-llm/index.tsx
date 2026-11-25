'use client';

import type { FC } from 'react';
import { EmptyState } from '@/shared/ui/empty-state';
import { ErrorState } from '@/shared/ui/error-state';
import { PageHeader } from '@/shared/ui/page-header';
import { SETTINGS_LLM_LABELS } from '@/views/settings-llm/constants';
import { useReadmeProviders } from '@/views/settings-llm/hooks/use-readme-providers';
import { ProvidersPanel } from '@/views/settings-llm/ui/providers-panel';
import css from './index.module.css';

export const SettingsLlmView: FC = () => {
	const { session, isAdmin, providers, isLoading, isError, refetch } =
		useReadmeProviders();

	if (session.isLoading) {
		return <p className={css.loading}>{SETTINGS_LLM_LABELS.common.loading}</p>;
	}

	if (!isAdmin) {
		return (
			<EmptyState
				title={SETTINGS_LLM_LABELS.common.adminOnlyTitle}
				description={SETTINGS_LLM_LABELS.common.adminOnlyDescription}
			/>
		);
	}

	if (isError) {
		return <ErrorState onRetry={refetch} />;
	}

	if (isLoading) {
		return <p className={css.loading}>{SETTINGS_LLM_LABELS.common.loading}</p>;
	}

	return (
		<section className={css.root}>
			<PageHeader
				description={SETTINGS_LLM_LABELS.description}
				title={SETTINGS_LLM_LABELS.title}
				withBackButton={false}
			/>
			<ProvidersPanel providers={providers} />
		</section>
	);
};
