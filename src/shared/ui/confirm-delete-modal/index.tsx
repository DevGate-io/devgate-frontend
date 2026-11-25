'use client';

import { Button, Group, Modal, Text } from '@mantine/core';
import type { FC } from 'react';
import { CONFIRM_DELETE_LABELS } from './constants';

type ConfirmDeleteModalProps = {
	opened: boolean;
	entityName: string;
	loading: boolean;
	onClose: () => void;
	onConfirm: () => void;
};

export const ConfirmDeleteModal: FC<ConfirmDeleteModalProps> = ({
	opened,
	entityName,
	loading,
	onClose,
	onConfirm,
}) => {
	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={CONFIRM_DELETE_LABELS.title}
		>
			<Text size='sm'>
				{CONFIRM_DELETE_LABELS.confirm} «{entityName}»
			</Text>
			<Group justify='flex-end' mt='lg'>
				<Button variant='default' onClick={onClose}>
					{CONFIRM_DELETE_LABELS.cancel}
				</Button>
				<Button color='red' loading={loading} onClick={onConfirm}>
					{CONFIRM_DELETE_LABELS.submit}
				</Button>
			</Group>
		</Modal>
	);
};
