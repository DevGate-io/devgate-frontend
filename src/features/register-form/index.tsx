'use client';

import { Button, PasswordInput, TextInput } from '@mantine/core';
import clsx from 'clsx';
import type { FC } from 'react';
import { useRegisterForm } from '@/features/register-form/hooks/use-register-form';
import { REGISTER_FORM_LABELS } from '@/features/register-form/models/register-form.constants';
import IdentificationThinIcon from '@/public/images/icons/identification-badge-thin.svg';
import PasswordThinIcon from '@/public/images/icons/password-thin.svg';
import css from './index.module.css';

type RegisterFormProps = {
	className?: string;
};

export const RegisterForm: FC<RegisterFormProps> = ({ className }) => {
	const { form, handlers, state } = useRegisterForm();

	return (
		<form
			className={clsx(css.form, className)}
			onSubmit={form.onSubmit(handlers.handleSubmit)}
		>
			<TextInput
				{...form.getInputProps('fullName')}
				label={REGISTER_FORM_LABELS.fullName}
				placeholder={REGISTER_FORM_LABELS.fullNamePlaceholder}
			/>

			<TextInput
				{...form.getInputProps('email')}
				type='email'
				leftSection={<IdentificationThinIcon />}
				label={REGISTER_FORM_LABELS.email}
			/>

			<PasswordInput
				{...form.getInputProps('password')}
				leftSection={<PasswordThinIcon />}
				label={REGISTER_FORM_LABELS.password}
			/>

			<Button type='submit' loading={state.isLoading}>
				{REGISTER_FORM_LABELS.submit}
			</Button>
		</form>
	);
};
