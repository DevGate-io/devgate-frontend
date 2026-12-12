'use client';

import { Button } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import type { FC } from 'react';
import type { ReadmeProviderType } from '@/entities/readme';
import { ConfirmDeleteModal } from '@/shared/ui/confirm-delete-modal';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { SETTINGS_LLM_LABELS } from '@/views/settings-llm/constants';
import { useReadmeProvidersPanel } from '@/views/settings-llm/hooks/use-readme-providers-panel';
import { ProviderCard } from '@/views/settings-llm/ui/provider-card';
import { ProviderFormModal } from '@/views/settings-llm/ui/provider-form-modal';
import css from './index.module.css';

type ProvidersPanelProps = {
	providers: ReadmeProviderType[];
};

export const ProvidersPanel: FC<ProvidersPanelProps> = ({ providers }) => {
	const { state, handlers } = useReadmeProvidersPanel();

	return (
		<section className={css.root}>
			<header className={css.header}>
				<h2 className={css.title}>{SETTINGS_LLM_LABELS.providers.title}</h2>
				<Button
					leftSection={<IconPlus size={16} />}
					onClick={handlers.handleOpenCreate}
				>
					{SETTINGS_LLM_LABELS.providers.add}
				</Button>
			</header>

			<ContentBuilder
				data={providers}
				emptyState={{
					title: SETTINGS_LLM_LABELS.providers.emptyTitle,
					description: SETTINGS_LLM_LABELS.providers.emptyDescription,
				}}
			>
				{(items) => (
					<ul className={css.grid}>
						{items.map((provider) => (
							<li key={provider.id}>
								<ProviderCard
									provider={provider}
									onEdit={handlers.handleOpenEdit}
									onDelete={handlers.handleOpenDelete}
									onTest={(target) => handlers.handleTest(target.id)}
									isTesting={state.testingId === provider.id}
								/>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>

			{state.createOpen && (
				<ProviderFormModal
					opened={state.createOpen}
					loading={state.isCreating}
					onClose={handlers.handleCloseCreate}
					onSubmit={handlers.handleCreate}
				/>
			)}
			{state.editProvider && (
				<ProviderFormModal
					key={state.editProvider.id}
					opened
					provider={state.editProvider}
					loading={state.isUpdating}
					onClose={handlers.handleCloseEdit}
					onSubmit={handlers.handleUpdate}
				/>
			)}
			<ConfirmDeleteModal
				opened={state.deleteTarget !== null}
				entityName={state.deleteTarget?.name ?? ''}
				loading={state.isDeleting}
				onClose={handlers.handleCloseDelete}
				onConfirm={() => void handlers.handleDelete()}
			/>
		</section>
	);
};
