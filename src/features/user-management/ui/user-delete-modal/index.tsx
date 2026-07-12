'use client';

import { Button, Modal, Text } from '@mantine/core';
import type { FC } from 'react';
import type { TeamMemberUserType } from '@/entities/user';
import { USER_MANAGEMENT_LABELS } from '@/features/user-management/constants';
import css from './index.module.css';

type UserDeleteModalProps = {
	opened: boolean;
	onClose: () => void;
	onConfirm: () => void;
	user: TeamMemberUserType | null;
	loading?: boolean;
};

export const UserDeleteModal: FC<UserDeleteModalProps> = ({
	opened,
	onClose,
	onConfirm,
	user,
	loading,
}) => {
	if (!user) {
		return null;
	}

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={USER_MANAGEMENT_LABELS.deleteTitle}
			radius='xl'
			size='sm'
		>
			<div className={css.body}>
				<Text size='sm'>
					{USER_MANAGEMENT_LABELS.deleteConfirm}{' '}
					<strong>{user.fullName}</strong>?
				</Text>
				<Text size='sm' c='dimmed'>
					{USER_MANAGEMENT_LABELS.deleteConfirmDetail}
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
					{USER_MANAGEMENT_LABELS.cancel}
				</Button>
				<Button
					type='button'
					color='danger'
					loading={loading}
					onClick={onConfirm}
					radius='md'
					size='sm'
				>
					{USER_MANAGEMENT_LABELS.delete}
				</Button>
			</div>
		</Modal>
	);
};
