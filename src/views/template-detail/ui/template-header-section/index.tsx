'use client';

import { Badge, Button, Checkbox, Modal, Text } from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import type { FC } from 'react';
import type { TemplateType } from '@/entities/template';
import { formatDate } from '@/shared/lib/format-date';
import { TEMPLATE_DETAIL_LABELS } from '@/views/template-detail/constants';
import { useTemplateHeaderSection } from '@/views/template-detail/ui/template-header-section/hooks/use-template-header-section';
import { UseTemplateButton } from '@/views/template-detail/ui/use-template-button';
import css from './index.module.css';

type TemplateHeaderSectionProps = {
	template: TemplateType;
};

export const TemplateHeaderSection: FC<TemplateHeaderSectionProps> = ({
	template,
}) => {
	const { handlers, state } = useTemplateHeaderSection(template);

	return (
		<>
			<header className={css.root}>
				<div className={css.text}>
					<h1 className={css.name}>{template.name}</h1>
					<p className={css.description}>{template.description}</p>
					{template.tags.length > 0 && (
						<ul className={css.tags}>
							{template.tags.map((tag) => (
								<li key={tag}>
									<Badge variant='light' color='lavender' radius='sm' size='sm'>
										{tag}
									</Badge>
								</li>
							))}
						</ul>
					)}
				</div>

				<div className={css.actions}>
					<Badge variant='light' color='gray' radius='sm'>
						{`${TEMPLATE_DETAIL_LABELS.createdAt}: ${formatDate(template.createdAt)}`}
					</Badge>

					<Button
						onClick={handlers.handleEdit}
						variant='light'
						color='lavender'
						size='sm'
					>
						<IconPencil aria-hidden='true' size={16} />
						{TEMPLATE_DETAIL_LABELS.editTemplate}
					</Button>

					<Button
						variant='light'
						color='danger'
						size='sm'
						onClick={handlers.handleOpenDelete}
						loading={state.isLoading}
					>
						<IconTrash aria-hidden='true' size={16} />
						{TEMPLATE_DETAIL_LABELS.deleteTemplate}
					</Button>

					<UseTemplateButton templateId={template.id} />
				</div>
			</header>

			<Modal
				opened={state.deleteOpened}
				onClose={handlers.handleCloseDelete}
				title={TEMPLATE_DETAIL_LABELS.deleteConfirmTitle}
				size='md'
				closeOnEscape={!state.isLoading}
				closeOnClickOutside={!state.isLoading}
				withCloseButton={!state.isLoading}
			>
				<Text mb='md'>{state.deleteConfirmMessage}</Text>
				<Checkbox
					classNames={{ label: css.repositoryLabel }}
					checked={state.deleteRepository}
					onChange={(event) =>
						handlers.handleDeleteRepositoryChange(event.currentTarget.checked)
					}
					label={state.deleteRepositoryLabel}
					description={TEMPLATE_DETAIL_LABELS.deleteRepositoryDescription}
					disabled={state.isLoading}
				/>
				<div className={css.modalActions}>
					<Button
						variant='subtle'
						onClick={handlers.handleCloseDelete}
						disabled={state.isLoading}
						type='button'
					>
						{TEMPLATE_DETAIL_LABELS.cancel}
					</Button>
					<Button
						color='danger'
						onClick={handlers.handleConfirmDelete}
						loading={state.isLoading}
					>
						{state.deleteRepository
							? TEMPLATE_DETAIL_LABELS.confirmDeleteWithRepository
							: TEMPLATE_DETAIL_LABELS.confirmDelete}
					</Button>
				</div>
			</Modal>
		</>
	);
};
