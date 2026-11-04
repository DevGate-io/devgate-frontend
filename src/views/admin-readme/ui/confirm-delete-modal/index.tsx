'use client';

import { Button, Group, Modal, Text } from '@mantine/core';
import type { FC } from 'react';
import { ADMIN_README_LABELS } from '@/views/admin-readme/constants';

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
			title={ADMIN_README_LABELS.common.delete}
		>
			<Text size='sm'>
				{ADMIN_README_LABELS.common.deleteConfirm} «{entityName}»
			</Text>
			<Group justify='flex-end' mt='lg'>
				<Button variant='default' onClick={onClose}>
					{ADMIN_README_LABELS.common.cancel}
				</Button>
				<Button color='red' loading={loading} onClick={onConfirm}>
					{ADMIN_README_LABELS.common.delete}
				</Button>
			</Group>
		</Modal>
	);
};
