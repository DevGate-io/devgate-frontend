'use client';

import { Button, Modal, Select } from '@mantine/core';
import type { FC } from 'react';
import { TeamRole } from '@/entities/team';
import { TEAM_DETAIL_LABELS } from '@/views/team-detail/constants';
import { useAddMemberForm } from '@/views/team-detail/ui/members-list/ui/add-member-form/hooks/use-add-member-form';
import css from './index.module.css';

type AddMemberFormProps = {
	teamId: string;
	opened: boolean;
	onClose: () => void;
};

export const AddMemberForm: FC<AddMemberFormProps> = ({
	teamId,
	opened,
	onClose,
}) => {
	const { form, users, handlers, state } = useAddMemberForm(
		teamId,
		opened,
		onClose,
	);

	console.log(form.values);

	return (
		<Modal
			opened={opened}
			onClose={handlers.handleClose}
			title={TEAM_DETAIL_LABELS.addMemberTitle}
			size='sm'
		>
			<form
				className={css.form}
				onSubmit={form.onSubmit(handlers.handleSubmit)}
			>
				<Select
					{...form.getInputProps('userId')}
					label={TEAM_DETAIL_LABELS.addMemberUserLabel}
					placeholder={TEAM_DETAIL_LABELS.addMemberUserPlaceholder}
					data={users.map((user) => ({
						value: user.id,
						label: `${user.fullName} (${user.email})`,
					}))}
					searchable
					required
				/>

				<Select
					{...form.getInputProps('role')}
					label={TEAM_DETAIL_LABELS.addMemberRoleLabel}
					data={[
						{ value: TeamRole.MEMBER, label: 'Участник' },
						{ value: TeamRole.MAINTAINER, label: 'Maintainer' },
						{ value: TeamRole.OWNER, label: 'Владелец' },
					]}
					required
				/>

				<div className={css.actions}>
					<Button variant='subtle' onClick={handlers.handleClose} type='button'>
						Отмена
					</Button>
					<Button type='submit' loading={state.isLoading}>
						Добавить
					</Button>
				</div>
			</form>
		</Modal>
	);
};
