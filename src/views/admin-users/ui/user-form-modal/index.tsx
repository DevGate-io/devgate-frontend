'use client';

import { Button, Modal, PasswordInput, Select, TextInput } from '@mantine/core';
import type { FC } from 'react';
import {
	ROLE_OPTIONS,
	USER_MANAGEMENT_LABELS,
} from '@/features/user-management/constants';
import { ADMIN_USERS_MODAL_LABELS } from '@/views/admin-users/constants';
import {
	type UserFormValuesType,
	useUserFormModal,
} from '@/views/admin-users/hooks/use-user-form-modal';
import css from './index.module.css';

type UserFormModalProps = {
	opened: boolean;
	onClose: () => void;
	onSubmit: (values: UserFormValuesType) => void;
	loading?: boolean;
	mode: 'create' | 'edit';
	initialValues?: Partial<UserFormValuesType>;
};

export const UserFormModal: FC<UserFormModalProps> = ({
	opened,
	onClose,
	onSubmit,
	loading,
	mode,
	initialValues,
}) => {
	const { form, handleSubmit, title, submitLabel } = useUserFormModal({
		opened,
		mode,
		initialValues,
		onSubmit,
	});

	return (
		<Modal
			opened={opened}
			onClose={onClose}
			title={title}
			radius='xl'
			size='md'
		>
			<form onSubmit={handleSubmit}>
				<div className={css.fields}>
					<TextInput
						{...form.getInputProps('fullName')}
						label={ADMIN_USERS_MODAL_LABELS.fullName.field}
						radius='md'
						size='sm'
					/>

					<TextInput
						{...form.getInputProps('email')}
						label={ADMIN_USERS_MODAL_LABELS.email.field}
						type='email'
						radius='md'
						size='sm'
					/>

					<PasswordInput
						{...form.getInputProps('password')}
						label={ADMIN_USERS_MODAL_LABELS.password.field}
						radius='md'
						size='sm'
					/>

					<Select
						{...form.getInputProps('role')}
						label={ADMIN_USERS_MODAL_LABELS.role.field}
						data={ROLE_OPTIONS}
						radius='md'
						size='sm'
						allowDeselect={false}
					/>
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
					<Button type='submit' loading={loading} radius='md' size='sm'>
						{submitLabel}
					</Button>
				</div>
			</form>
		</Modal>
	);
};
