'use client';

import { Button, Modal, Text } from '@mantine/core';
import type { FC } from 'react';
import type { IntegrationType } from '@/entities/integration';
import { ADMIN_INTEGRATIONS_MODAL_LABELS } from '@/views/admin-integrations/constants';
import css from './index.module.css';

type IntegrationDeleteModalProps = {
	opened: boolean;
	onClose: () => void;
	onConfirm: () => void;
	integration: IntegrationType | null;
	loading?: boolean;
};

export const IntegrationDeleteModal: FC<IntegrationDeleteModalProps> = ({
	opened,
	onClose,
	onConfirm,
	integration,
	loading,
}) => {
	if (!integration) {
		return null;
	}

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={ADMIN_INTEGRATIONS_MODAL_LABELS.deleteTitle}
			radius='xl'
			size='sm'
		>
			<div className={css.body}>
				<Text size='sm'>
					{ADMIN_INTEGRATIONS_MODAL_LABELS.deleteConfirm}{' '}
					<strong>{integration.name}</strong>?
				</Text>
				<Text size='sm' c='dimmed'>
					{ADMIN_INTEGRATIONS_MODAL_LABELS.deleteConfirmDetail}
				</Text>
			</div>

			<div className={css.actions}>
				<Button
					type='button'
					variant='default'
					onClick={onClose}
					radius='md'
					size='sm'
				>
					{ADMIN_INTEGRATIONS_MODAL_LABELS.cancel}
				</Button>
				<Button
					type='button'
					color='danger'
					loading={loading}
					onClick={onConfirm}
					radius='md'
					size='sm'
				>
					{ADMIN_INTEGRATIONS_MODAL_LABELS.delete}
				</Button>
			</div>
		</Modal>
	);
};
