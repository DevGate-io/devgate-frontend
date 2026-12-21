'use client';

import { isEmail, useForm } from '@mantine/form';
import { useEffect, useEffectEvent } from 'react';
import type { Role } from '@/entities/user';
import { ADMIN_USERS_MODAL_LABELS } from '@/views/admin-users/constants';

export type UserFormValuesType = {
	fullName: string;
	email: string;
	password: string;
	role: Role | null;
};

type UseUserFormModalParams = {
	opened: boolean;
	mode: 'create' | 'edit';
	initialValues?: Partial<UserFormValuesType>;
	onSubmit: (values: UserFormValuesType) => void;
};

export const useUserFormModal = ({
	opened,
	mode,
	initialValues,
	onSubmit,
}: UseUserFormModalParams) => {
	const form = useForm<UserFormValuesType>({
		mode: 'uncontrolled',
		validateInputOnBlur: true,
		initialValues: {
			fullName: initialValues?.fullName ?? '',
			email: initialValues?.email ?? '',
			password: '',
			role: initialValues?.role ?? null,
		},
		validate: {
			fullName: (value) =>
				value.trim().length > 0
					? null
					: ADMIN_USERS_MODAL_LABELS.fullName.required,
			email: (value) => {
				if (value.trim().length === 0) {
					return ADMIN_USERS_MODAL_LABELS.email.required;
				}
				const check = isEmail(ADMIN_USERS_MODAL_LABELS.email.invalid);
				return check(value);
			},
			password: (value) => {
				if (mode === 'edit' && value.length === 0) {
					return null;
				}
				return value.length >= 8 ? null : ADMIN_USERS_MODAL_LABELS.password.min;
			},
			role: (value) =>
				value != null ? null : ADMIN_USERS_MODAL_LABELS.role.field,
		},
	});

	const resetForm = useEffectEvent(() => {
		form.reset();
	});

	useEffect(() => {
		if (!opened) {
			resetForm();
		}
	}, [opened]);

	const handleSubmit = form.onSubmit((values) => {
		onSubmit(values);
	});

	return {
		form,
		handleSubmit,
		title:
			mode === 'create'
				? ADMIN_USERS_MODAL_LABELS.createTitle
				: ADMIN_USERS_MODAL_LABELS.editTitle,
		submitLabel:
			mode === 'create'
				? ADMIN_USERS_MODAL_LABELS.create
				: ADMIN_USERS_MODAL_LABELS.save,
	};
};
