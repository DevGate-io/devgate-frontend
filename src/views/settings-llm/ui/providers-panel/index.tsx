'use client';

import { Button } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import type { FC } from 'react';
import { useState } from 'react';
import type { ReadmeProviderType } from '@/entities/readme';
import type { ReadmeProviderCreateType } from '@/shared/api/readme/create-readme-provider';
import { ConfirmDeleteModal } from '@/shared/ui/confirm-delete-modal';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { SETTINGS_LLM_LABELS } from '@/views/settings-llm/constants';
import { useReadmeProviderActions } from '@/views/settings-llm/hooks/use-readme-provider-actions';
import type { ReadmeProviderFormSubmitType } from '@/views/settings-llm/hooks/use-readme-provider-form';
import { ProviderCard } from '@/views/settings-llm/ui/provider-card';
import { ProviderFormModal } from '@/views/settings-llm/ui/provider-form-modal';
import css from './index.module.css';

type ProvidersPanelProps = {
	providers: ReadmeProviderType[];
};

export const ProvidersPanel: FC<ProvidersPanelProps> = ({ providers }) => {
	const actions = useReadmeProviderActions();
	const [createOpen, setCreateOpen] = useState(false);
	const [editProvider, setEditProvider] = useState<ReadmeProviderType | null>(
		null,
	);
	const [deleteTarget, setDeleteTarget] = useState<ReadmeProviderType | null>(
		null,
	);

	const handleCreate = async (values: ReadmeProviderFormSubmitType) => {
		const dto: ReadmeProviderCreateType = {
			name: values.name,
			kind: values.kind,
			baseUrl: values.baseUrl,
			model: values.model,
			models: values.models,
			apiKey: values.apiKey,
			apiKeyHeader: values.apiKeyHeader,
			chatPath: values.chatPath,
			isDefault: values.isDefault,
		};
		try {
			await actions.create(dto);
			setCreateOpen(false);
		} catch {
			return;
		}
	};

	const handleUpdate = async (values: ReadmeProviderFormSubmitType) => {
		if (!editProvider) {
			return;
		}
		try {
			await actions.update({
				id: editProvider.id,
				dto: {
					name: values.name,
					kind: values.kind,
					baseUrl: values.baseUrl,
					model: values.model,
					models: values.models,
					...(values.apiKey ? { apiKey: values.apiKey } : {}),
					clearApiKey: values.clearApiKey,
					apiKeyHeader: values.apiKeyHeader,
					chatPath: values.chatPath,
					isDefault: values.isDefault,
					isActive: values.isActive,
				},
			});
			setEditProvider(null);
		} catch {
			return;
		}
	};

	const handleDelete = async () => {
		if (!deleteTarget) {
			return;
		}
		try {
			await actions.remove(deleteTarget.id);
			setDeleteTarget(null);
		} catch {
			return;
		}
	};

	return (
		<section className={css.root}>
			<header className={css.header}>
				<h2 className={css.title}>{SETTINGS_LLM_LABELS.providers.title}</h2>
				<Button
					leftSection={<IconPlus size={16} />}
					onClick={() => setCreateOpen(true)}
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
									onEdit={setEditProvider}
									onDelete={setDeleteTarget}
									onTest={(target) => actions.test(target.id)}
									isTesting={actions.testingId === provider.id}
								/>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>

			{createOpen && (
				<ProviderFormModal
					opened={createOpen}
					loading={actions.isCreating}
					onClose={() => setCreateOpen(false)}
					onSubmit={handleCreate}
				/>
			)}
			{editProvider && (
				<ProviderFormModal
					key={editProvider.id}
					opened
					provider={editProvider}
					loading={actions.isUpdating}
					onClose={() => setEditProvider(null)}
					onSubmit={handleUpdate}
				/>
			)}
			<ConfirmDeleteModal
				opened={deleteTarget !== null}
				entityName={deleteTarget?.name ?? ''}
				loading={actions.isDeleting}
				onClose={() => setDeleteTarget(null)}
				onConfirm={() => void handleDelete()}
			/>
		</section>
	);
};
